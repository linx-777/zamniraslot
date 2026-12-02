import { useEffect, useRef } from 'react'

export default function Modal({ open, onClose, title, text, actions, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} onClose={onClose}>
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
      <div className="row end">{actions}</div>
    </dialog>
  )
}
