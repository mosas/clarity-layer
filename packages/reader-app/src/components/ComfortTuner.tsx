import { useEffect, useRef, useState } from 'react'
import {
  COMFORT_CONTROL_RANGES,
  readComfortControl,
  type ComfortControlName,
} from '@clarity/core'
import { useProfileStore } from '../state/profile.store'
import '../state/reading-position.store'
import '../styles/comfort-tuner.css'

const CONTROLS: {
  name: ComfortControlName
  label: string
  low: string
  high: string
  words: [string, string, string]
}[] = [
  { name: 'text_size', label: '字的大小', low: '小', high: '大', words: ['较小', '适中', '较大'] },
  { name: 'line_spacing', label: '行与行的距离', low: '紧', high: '松', words: ['紧', '适中', '松'] },
  { name: 'background_softness', label: '背景感觉', low: '亮', high: '柔和', words: ['亮', '适中', '柔和'] },
  { name: 'line_width', label: '每行长度', low: '长', high: '短', words: ['长', '适中', '短'] },
  { name: 'text_clarity', label: '文字清晰度', low: '轻', high: '清楚', words: ['较轻', '适中', '清楚'] },
]

const SWITCHES: { name: ComfortControlName; label: string }[] = [
  { name: 'audio_assist', label: '需要时可以朗读当前段落' },
  { name: 'eye_rest', label: '眼睛累时提醒我休息一下' },
]

function wordFor(control: ComfortControlName, value: number): string {
  if (control === 'text_clarity') {
    if (value <= 400) return '较轻'
    if (value >= 550) return '清楚'
    return '适中'
  }
  const range = COMFORT_CONTROL_RANGES[control]
  const span = range.max - range.min || 1
  const t = (value - range.min) / span
  const entry = CONTROLS.find(item => item.name === control)!
  if (t < 0.34) return entry.words[0]
  if (t > 0.66) return entry.words[2]
  return entry.words[1]
}

export function ComfortTuner() {
  const profile = useProfileStore(s => s.profile)
  const undo = useProfileStore(s => s.undo)
  const previewComfort = useProfileStore(s => s.previewComfort)
  const undoComfort = useProfileStore(s => s.undoComfort)
  const resetComfort = useProfileStore(s => s.resetComfort)
  const saveReadingProfile = useProfileStore(s => s.saveReadingProfile)
  const [open, setOpen] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const [saveStatus, setSaveStatus] = useState('')
  const titleRef = useRef<HTMLHeadingElement>(null)
  const openRef = useRef<HTMLButtonElement>(null)
  const announceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!open) return
    titleRef.current?.focus({ preventScroll: true })
  }, [open])

  useEffect(() => () => {
    if (announceTimer.current) clearTimeout(announceTimer.current)
  }, [])

  function announce(text: string) {
    if (announceTimer.current) clearTimeout(announceTimer.current)
    announceTimer.current = setTimeout(() => setAnnouncement(text), 400)
  }

  function commit(control: ComfortControlName, value: number) {
    setSaveStatus('')
    announce(previewComfort(control, value))
  }

  function close() {
    setOpen(false)
    openRef.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <button
        ref={openRef}
        type="button"
        className="clarity-tuner-open"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        舒适调节
      </button>
      {open && (
        <section className="clarity-tuner" role="dialog" aria-labelledby="clarity-tuner-title">
          <h2 id="clarity-tuner-title" ref={titleRef} tabIndex={-1}>舒适调节</h2>
          <p className="clarity-tuner-current">当前：{profile.name}</p>
          {CONTROLS.map(control => {
            const range = COMFORT_CONTROL_RANGES[control.name]
            const value = readComfortControl(control.name, profile)
            const currentWord = wordFor(control.name, value)
            const labelId = `clarity-tuner-${control.name}`
            return (
              <div key={control.name} className="clarity-tuner-control">
                <span id={labelId} className="clarity-tuner-label">{control.label}</span>
                <span className="clarity-tuner-state">当前{currentWord}</span>
                <div className="clarity-tuner-row">
                  <button
                    type="button"
                    className="clarity-tuner-step"
                    aria-label={`${control.label} 减小`}
                    disabled={value <= range.min}
                    onClick={() => commit(control.name, value - range.step)}
                  >
                    -
                  </button>
                  <input
                    className="clarity-tuner-slider"
                    type="range"
                    min={range.min}
                    max={range.max}
                    step={range.step}
                    value={value}
                    aria-labelledby={labelId}
                    aria-valuetext={`当前${currentWord}`}
                    onChange={(event) => commit(control.name, Number(event.target.value))}
                    onKeyDown={(event) => {
                      if (event.key === 'Home') {
                        event.preventDefault()
                        commit(control.name, range.min)
                        return
                      }
                      if (event.key === 'End') {
                        event.preventDefault()
                        commit(control.name, range.max)
                        return
                      }
                      if (!event.shiftKey) return
                      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
                      event.preventDefault()
                      const direction = event.key === 'ArrowRight' ? 1 : -1
                      commit(control.name, value + direction * range.largeStep)
                    }}
                  />
                  <button
                    type="button"
                    className="clarity-tuner-step"
                    aria-label={`${control.label} 增大`}
                    disabled={value >= range.max}
                    onClick={() => commit(control.name, value + range.step)}
                  >
                    +
                  </button>
                </div>
                <span className="clarity-tuner-scale">{control.low} — {control.high}</span>
              </div>
            )
          })}
          {SWITCHES.map(control => {
            const on = readComfortControl(control.name, profile) === 1
            const state = on ? '已开启' : '已关闭'
            return (
              <div key={control.name} className="clarity-tuner-control">
                <button
                  type="button"
                  className="clarity-tuner-action clarity-tuner-switch"
                  aria-pressed={on}
                  onClick={() => commit(control.name, on ? 0 : 1)}
                >
                  {control.label}，{state}
                </button>
              </div>
            )
          })}
          <div className="clarity-tuner-actions">
            <button
              type="button"
              className="clarity-tuner-action"
              disabled={undo.length === 0}
              onClick={() => {
                const text = undoComfort()
                if (text) announce(text)
              }}
            >
              撤回刚才的调整
            </button>
            <button
              type="button"
              className="clarity-tuner-action"
              onClick={() => {
                void saveReadingProfile().then(text => {
                  setSaveStatus(text)
                  announce(text)
                }).catch(() => {
                  setSaveStatus('')
                })
              }}
            >
              保存为我的阅读方式
            </button>
            <button
              type="button"
              className="clarity-tuner-action"
              onClick={() => {
                setSaveStatus('')
                announce(resetComfort())
              }}
            >
              恢复默认
            </button>
            <button type="button" className="clarity-tuner-action" onClick={close}>
              完成
            </button>
          </div>
          {saveStatus && <p className="clarity-tuner-current">{saveStatus}</p>}
          <div className="clarity-tuner-live" aria-live="polite">{announcement}</div>
        </section>
      )}
    </>
  )
}
