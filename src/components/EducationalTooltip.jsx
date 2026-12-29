import { useEffect, useRef, useState } from 'react'
import { concepts } from '../data/concepts.js'

const autoShown = new Set()

// Popup de concepto económico. Aparece en contexto, nunca interrumpe:
// es un chip con borde punteado que el jugador puede abrir si quiere profundizar.
// Se auto-abre la primera vez que se encuentra en la sesión.
export default function EducationalTooltip({ conceptId, label, onSeen }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const concept = concepts[conceptId]

  // La primera vez en la sesión el chip late para invitar a abrirlo; ya no se
  // abre solo (tapaba los medidores al entrar a la partida).
  const [nuevo, setNuevo] = useState(() => !autoShown.has(conceptId))
  useEffect(() => {
    autoShown.add(conceptId)
  }, [conceptId])

  // Cierra con Escape o tocando fuera.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  if (!concept) return null

  function toggle() {
    const next = !open
    setOpen(next)
    setNuevo(false)
    if (next && onSeen) onSeen(conceptId)
  }

  return (
    <span ref={rootRef} className="relative inline-block">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className={`cursor-pointer rounded-full border border-dashed border-ink-mute/60 bg-surface/70 px-2.5 py-1 font-nunito text-[0.66rem] font-bold text-ink-soft transition-colors hover:border-ink-mute ${nuevo ? 'animate-slow-pulse' : ''}`}
      >
        {label || concept.title} ⓘ
      </button>

      {open && (
        <span
          role="dialog"
          className="animate-fade-up shadow-panel absolute bottom-full left-0 z-30 mb-2 block w-64 max-w-[80vw] rounded-[16px] bg-panel p-3 text-left"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar"
            className="absolute right-2 top-1.5 flex h-6 w-6 items-center justify-center rounded-full font-nunito text-[0.8rem] font-extrabold text-ink-soft"
          >
            ✕
          </button>
          <span className="block pr-6 font-round text-[0.86rem] font-bold text-ink-warm">
            {concept.title}
          </span>
          <span className="mt-1 block font-nunito text-[0.78rem] italic text-ink-mute">
            {concept.short}
          </span>
          <span className="mt-1.5 block font-nunito text-[0.82rem] leading-snug text-ink-soft">
            {concept.body}
          </span>
        </span>
      )}
    </span>
  )
}
