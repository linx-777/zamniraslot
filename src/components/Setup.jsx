import { useState } from 'react'
import { validateCount } from '../lib.js'

export default function Setup({ onGenerate }) {
  const [val, setVal] = useState('')
  const [err, setErr] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const m = validateCount(val)
    setErr(m)
    if (!m) onGenerate(parseInt(val.trim(), 10))
  }

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="big">ZAMNIRA <span>2026</span></p>
            <p className="tag">CULTURAL EVENT</p>
            <p className="dept">Department of Computer Science &amp; Applications<br />Loyola College, Chennai</p>
            <h2>Pick Your Slot. Own Your Moment.</h2>
            <p className="lead">Experience the excitement of digital slot selection. Choose your card and discover your stage order!</p>
          </div>
          <div className="fan" aria-hidden="true">
            {[0, 1, 2].map((i) => <div key={i} className={`mini m${i}`}><i className="z" /></div>)}
          </div>
        </div>
      </section>
      <div className="wrap">
        <form className="form" onSubmit={submit} noValidate>
          <label htmlFor="count">How many teams are participating?</label>
          <input id="count" inputMode="numeric" autoComplete="off" placeholder="e.g. 20" value={val}
            aria-invalid={!!err} aria-describedby="err"
            onChange={(e) => { setVal(e.target.value); setErr('') }} />
          <div className="err" id="err" role="alert">{err}</div>
          <button className="btn wide" type="submit">Generate Cards</button>
        </form>
      </div>
    </>
  )
}
