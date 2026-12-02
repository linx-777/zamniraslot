import { useRef, useState } from 'react'
import { KEY, MUTE_KEY, availableCards, chime, loadEvent, newEvent, pickedNums, saveEvent, store } from './lib.js'
import Header from './components/Header.jsx'
import Setup from './components/Setup.jsx'
import Deck from './components/Deck.jsx'
import { Completion, Dashboard, Footer } from './components/Dashboard.jsx'
import Reveal from './components/Reveal.jsx'
import Modal from './components/Modal.jsx'

export default function App() {
  const [ev, setEv] = useState(loadEvent)
  const [cur, setCur] = useState(() => (ev ? Math.max(0, ev.picked.indexOf(false)) : 0))
  const [pending, setPending] = useState(-1) // card flipping, number not yet revealed
  const [reveal, setReveal] = useState(null)
  const [muted, setMuted] = useState(() => store.get(MUTE_KEY) === '1')
  const [confirm, setConfirm] = useState(false)
  const [results, setResults] = useState(false)
  const lock = useRef(false)

  const toggleMute = () => { store.set(MUTE_KEY, muted ? '0' : '1'); setMuted(!muted) }

  const generate = (n) => {
    const e = newEvent(n)
    saveEvent(e); lock.current = false; setEv(e); setCur(0)
  }

  const pick = () => {
    if (lock.current || !ev || ev.picked[cur]) return
    lock.current = true
    const picked = [...ev.picked]; picked[cur] = true
    const e = { ...ev, picked }
    saveEvent(e); setEv(e); setPending(cur)
    setTimeout(() => {
      setPending(-1); setReveal(ev.nums[cur])
      if (!muted) chime()
    }, 620)
  }

  const closeReveal = () => {
    if (reveal === null) return
    setReveal(null); lock.current = false
    const rest = availableCards(ev)
    if (rest.length) setCur(rest.find((i) => i > cur) ?? rest[0])
  }

  const reset = () => {
    store.del(KEY)
    lock.current = false
    setEv(null); setCur(0); setPending(-1); setReveal(null); setConfirm(false)
    window.scrollTo(0, 0)
  }

  const complete = ev && ev.picked.every(Boolean) && reveal === null && pending < 0
  const sorted = ev ? pickedNums(ev) : []

  return (
    <>
      <Header showSound={!!ev} muted={muted} onMute={toggleMute} />
      {!ev ? (
        <>
          <Setup onGenerate={generate} />
          <Footer />
        </>
      ) : (
        <>
          <main className="wrap">
            {complete ? (
              <Completion nums={sorted} onView={() => setResults(true)} />
            ) : (
              <Deck ev={ev} cur={cur} setCur={setCur} onPick={pick} locked={lock.current || reveal !== null} />
            )}
            <Dashboard ev={ev} hide={pending} />
          </main>
          <Footer onReset={() => setConfirm(true)} />
        </>
      )}
      <Reveal num={reveal} onDone={closeReveal} />
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Reset this event?"
        text="All selected cards and results will be erased. This cannot be undone."
        actions={<>
          <button className="btn ghost" onClick={() => setConfirm(false)}>Keep event</button>
          <button className="btn danger" onClick={reset}>Erase and reset</button>
        </>} />
      <Modal open={results} onClose={() => setResults(false)} title="Complete results"
        text="Allocated slot numbers in ascending order."
        actions={<button className="btn" onClick={() => setResults(false)}>Close</button>}>
        <div className="chips lg">{sorted.map((n) => <span className="chip" key={n}>{n}</span>)}</div>
      </Modal>
    </>
  )
}
