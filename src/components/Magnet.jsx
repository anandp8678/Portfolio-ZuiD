import { useEffect, useRef } from 'react'

/**
 * Applies a subtle magnetic cursor pull to its child element on desktop pointers.
 */
export default function Magnet({ children, strength = 0.24, padding = 40, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return
    }

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const inside =
        Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding

      if (inside) {
        el.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px, 0)`
      } else {
        el.style.transform = 'translate3d(0, 0, 0)'
      }
    }

    const onLeave = () => {
      el.style.transform = 'translate3d(0, 0, 0)'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [strength, padding])

  return (
    <span ref={ref} className={`magnet ${className}`.trim()}>
      {children}
    </span>
  )
}
