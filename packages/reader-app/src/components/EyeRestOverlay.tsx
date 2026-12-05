import { useEffect, useState } from 'react'
import '../styles/reader-chrome.css'

export function EyeRestOverlay({ onDismiss }: { onDismiss: () => void }) {
  const [seconds, setSeconds] = useState(20)
  useEffect(() => {
    if (seconds <= 0) return onDismiss()
    const t = setTimeout(() => setSeconds(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds, onDismiss])

  return (
    <div
      className="clarity-eye-rest"
      role="dialog"
      aria-label="休息提醒"
    >
      <div className="clarity-eye-rest-panel">
        <div className="clarity-eye-rest-title">休息一下眼睛</div>
        <div className="clarity-eye-rest-copy">
          看一下远处 20 秒。如果想听读，朗读会继续。
        </div>
        <div className="clarity-eye-rest-count">{seconds}</div>
        <button
          type="button"
          className="clarity-eye-rest-dismiss"
          onClick={onDismiss}
        >
          继续阅读
        </button>
      </div>
    </div>
  )
}
