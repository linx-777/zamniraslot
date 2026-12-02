import { pickedNums } from '../lib.js'

const Chips = ({ nums, empty }) =>
  nums.length ? <div className="chips">{nums.map((n) => <span className="chip" key={n}>{n}</span>)}</div>
              : <p className="empty">{empty}</p>

export function Dashboard({ ev, hide }) {
  const nums = pickedNums(ev, hide)
  const pct = Math.round((nums.length / ev.n) * 100)
  const stats = [['Total Teams', ev.n], ['Slots Allocated', nums.length], ['Slots Remaining', ev.n - nums.length], ['Allocation Progress', `${pct}%`]]
  return (
    <section aria-label="Results dashboard">
      <div className="stats">
        {stats.map(([l, v]) => <div className="stat" key={l}><b>{v}</b><span>{l}</span></div>)}
      </div>
      <div className="bar" role="progressbar" aria-label="Allocation progress" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
        <i style={{ width: `${pct}%` }} />
      </div>
      <div className="panel">
        <h3>Revealed slot numbers</h3>
        <Chips nums={nums} empty="No slots revealed yet. Numbers appear here after each pick." />
      </div>
    </section>
  )
}

export function Completion({ nums, onView }) {
  return (
    <section className="done">
      <h2>All Slots Successfully Allocated!</h2>
      <p>Every team now has a stage position.</p>
      <div className="chips">{nums.map((n) => <span className="chip" key={n}>{n}</span>)}</div>
      <button className="btn" onClick={onView}>View complete results</button>
    </section>
  )
}

export function Footer({ onReset }) {
  return (
    <footer className="foot">
      <div className="wrap row">
        <div className="foot-id">
          <span>ZAMNIRA 2026 &middot; Loyola College, Chennai</span>
          <span className="credit">Developed by <b>Linkeshwar Ku</b></span>
        </div>
        {onReset && (
          <span className="org">Organiser controls
            <button className="btn ghost-light" onClick={onReset}>Reset Event</button>
          </span>
        )}
      </div>
    </footer>
  )
}
