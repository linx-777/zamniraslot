export default function Header({ showSound, muted, onMute }) {
  return (
    <header className="top">
      <div className="wrap row">
        <div>
          <div className="mark"><h1>ZAMNIRA</h1><span className="yr">2026</span></div>
          <p className="sub">Department of Computer Science &amp; Applications, Loyola College, Chennai</p>
        </div>
        {showSound && (
          <button className="ibtn" onClick={onMute} aria-pressed={muted}>{muted ? 'Sound off' : 'Sound on'}</button>
        )}
      </div>
    </header>
  )
}
