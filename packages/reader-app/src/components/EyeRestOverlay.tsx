import { useEffect, useState } from 'react'

export function EyeRestOverlay({ onDismiss }: { onDismiss: () => void }) {
  const [seconds, setSeconds] = useState(20)
  useEffect(() => {
    if (seconds <= 0) return onDismiss()
    const t = setTimeout(() => setSeconds(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds, onDismiss])

  return (
    <div
      role="dialog"
      aria-label="Eye rest reminder"
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(20, 20, 22, 0.75)',
        color: '#F2EAD9', display: 'grid', placeItems: 'center',
        zIndex: 999,
      }}
    >
      <div style={{ textAlign: 'center', padding: 24 }}>
        <div style={{ fontSize: 28, marginBottom: 12 }}>休息一下眼睛</div>
        <div style={{ opacity: 0.8, marginBottom: 18 }}>
          看一下远处 20 秒。如果想听读，朗读会继续。
        </div>
        <div style={{ fontSize: 42, fontWeight: 600 }}>{seconds}</div>
        <button
          onClick={onDismiss}
          style={{
            marginTop: 18, padding: '8px 18px', borderRadius: 10,
            border: '1px solid #6E6354', background: 'transparent',
            color: '#F2EAD9', cursor: 'pointer',
          }}
        >
          继续阅读
        </button>
      </div>
    </div>
  )
}
