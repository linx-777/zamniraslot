import { useEffect, useMemo, useRef } from 'react'

const COLORS = ['#F5C842', '#174B91', '#EAF2FF', '#F5C842']

export default function Reveal({ num, onDone }) {
  const btn = useRef(null)
  const bits = useMemo(() => Array.from({ length: 44 }, (_, i) => {
    const a = Math.random() * 6.283, d = 120 + Math.random() * 190
    return { c: COLORS[i % 4], x: Math.cos(a) * d, y: Math.sin(a) * d - 40, r: Math.random() * 720 }
  }), [num])

  useEffect(() => {
    if (num === null) return
    btn.current?.focus()
    const k = (e) => e.key === 'Escape' && onDone()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [num, onDone])

  if (num === null) return null
  return (
    <div className="veil">
      <div className="reveal" role="dialog" aria-modal="true" aria-labelledby="rv">
        <p id="rv">Your Slot Number Is…</p>
        <div className="n" aria-live="assertive">{num}</div>
        <button ref={btn} className="btn" onClick={onDone}>Done</button>
        {bits.map((b, i) => (
          <span className="cf" key={i} style={{ background: b.c, '--x': `${b.x}px`, '--y': `${b.y}px`, '--r': `${b.r}deg` }} />
        ))}
      </div>
    </div>
  )
}
