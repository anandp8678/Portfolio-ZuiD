import { useEffect, useRef } from 'react'

/**
 * Lightweight full-viewport canvas overlay that emits subtle crimson sparks on click.
 */
export default function ClickSpark({
  children,
  sparkColor = '#e84660',
  sparkCount = 8,
  sparkRadius = 18,
  duration = 420,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let sparks = []
    let raf = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const draw = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      sparks = sparks.filter((s) => now - s.start < duration)

      for (const s of sparks) {
        const t = (now - s.start) / duration
        const ease = 1 - Math.pow(1 - t, 3)
        const dist = ease * sparkRadius
        const len = (1 - ease) * 7
        const x1 = s.x + Math.cos(s.angle) * dist
        const y1 = s.y + Math.sin(s.angle) * dist
        const x2 = s.x + Math.cos(s.angle) * (dist + len)
        const y2 = s.y + Math.sin(s.angle) * (dist + len)

        ctx.strokeStyle = sparkColor
        ctx.globalAlpha = 1 - t
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
      ctx.globalAlpha = 1

      if (sparks.length > 0) {
        raf = requestAnimationFrame(draw)
      } else {
        raf = 0
      }
    }

    const onPointerDown = (e) => {
      const now = performance.now()
      for (let i = 0; i < sparkCount; i++) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          angle: (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.25,
          start: now,
        })
      }
      if (!raf) raf = requestAnimationFrame(draw)
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [sparkColor, sparkCount, sparkRadius, duration])

  return (
    <>
      <canvas ref={canvasRef} className="click-spark-canvas" aria-hidden="true" />
      {children}
    </>
  )
}
