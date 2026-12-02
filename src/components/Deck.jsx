import { useEffect, useRef, useState } from 'react'
import { availableCards, rand } from '../lib.js'

function SlotCard({ index, num, flipped, locked, onPick }) {
  return (
    <button className={`sc${flipped ? ' flipped' : ''}`} onClick={onPick} disabled={flipped || locked}
      aria-label={flipped ? `Card ${index + 1}, selected` : `Card ${index + 1}, face down. Tap to reveal your slot.`}>
      <span className="in">
        <span className="face back"><i className="z" /><b>ZAMNIRA</b></span>
        <span className="face front"><small>Your slot</small><em>{num}</em></span>
      </span>
    </button>
  )
}

export default function Deck({ ev, cur, setCur, onPick, locked }) {
  const [dir, setDir] = useState(1)
  const touch = useRef(null)
  const avail = availableCards(ev)
  const list = ev.picked[cur] ? [...avail, cur].sort((a, b) => a - b) : avail
  const pos = Math.max(0, list.indexOf(cur))

  const go = (d) => {
    if (locked || list.length < 2) return
    setDir(d); setCur(list[(pos + d + list.length) % list.length])
  }
  const surprise = () => {
    if (locked || list.length < 2) return
    const others = list.filter((i) => i !== cur)
    setDir(1); setCur(others[rand(others.length)])
  }

  useEffect(() => {
    const k = (e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const done = ev.picked[cur]
  return (
    <section className="stage" aria-label="Card selection">
      <h2>Choose your card</h2>
      <p className="count">Card {pos + 1} of {list.length} remaining</p>
      <div className="carousel"
        onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
        onTouchEnd={(e) => {
          if (touch.current === null) return
          const dx = e.changedTouches[0].clientX - touch.current
          touch.current = null
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        }}>
        <button className="nav" onClick={() => go(-1)} disabled={locked || list.length < 2} aria-label="Previous card">&#8249;</button>
        <div className="deck">
          <div key={cur} className={`slide ${dir > 0 ? 'in-r' : 'in-l'}`}>
            <SlotCard index={cur} num={done ? ev.nums[cur] : null} flipped={done} locked={locked} onPick={onPick} />
          </div>
        </div>
        <button className="nav" onClick={() => go(1)} disabled={locked || list.length < 2} aria-label="Next card">&#8250;</button>
      </div>
      <p className="tip">Tap the card to reveal your slot. Swipe or use the arrows to browse.</p>
      <button className="btn ghost-light" onClick={surprise} disabled={locked || list.length < 2}>Surprise me</button>
    </section>
  )
}
