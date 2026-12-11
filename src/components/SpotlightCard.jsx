import { useEffect, useRef } from 'react'

/**
 * React Bits-inspired SpotlightCard with pointer-tracking crimson surface glow
 * and proximity border illumination across neighboring cards.
 */
export default function SpotlightCard({ children, className = '', proximity = 120 }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse) return

    const container = el.parentElement
    if (!container) return

    let raf = 0
    let lastEvent = null

    const update = () => {
      raf = 0
      if (!lastEvent) return
      const rect = el.getBoundingClientRect()
      const x = lastEvent.clientX - rect.left
      const y = lastEvent.clientY - rect.top

      const dx = Math.max(0, rect.left - lastEvent.clientX, lastEvent.clientX - rect.right)
      const dy = Math.max(0, rect.top - lastEvent.clientY, lastEvent.clientY - rect.bottom)
      const dist = Math.hypot(dx, dy)

      el.style.setProperty('--spot-x', `${x.toFixed(1)}px`)
      el.style.setProperty('--spot-y', `${y.toFixed(1)}px`)

      if (dist === 0) {
        el.style.setProperty('--spot-inner', '1')
        el.style.setProperty('--spot-border', '1')
      } else if (dist < proximity) {
        const edgeStrength = Math.max(0, 1 - dist / proximity)
        el.style.setProperty('--spot-inner', '0')
        el.style.setProperty('--spot-border', edgeStrength.toFixed(3))
      } else {
        el.style.setProperty('--spot-inner', '0')
        el.style.setProperty('--spot-border', '0')
      }
    }

    const onMove = (event) => {
      lastEvent = event
      if (!raf) raf = requestAnimationFrame(update)
    }

    const onLeave = () => {
      lastEvent = null
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
      el.style.setProperty('--spot-inner', '0')
      el.style.setProperty('--spot-border', '0')
    }

    container.addEventListener('pointermove', onMove, { passive: true })
    container.addEventListener('pointerleave', onLeave)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerleave', onLeave)
    }
  }, [proximity])

  return (
    <div ref={cardRef} className={`spotlight-card ${className}`.trim()}>
      <div className="spotlight-card__inner">{children}</div>
    </div>
  )
}
