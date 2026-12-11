import { useEffect, useState } from 'react'

/**
 * Reveals text word-by-word from a soft blur into crisp focus.
 */
export function BlurText({ text, delay = 0, stepMs = 70, className = '' }) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean)

  return (
    <span className={`blur-text ${className}`.trim()}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="blur-text__word"
          style={{ animationDelay: `${delay + i * stepMs}ms` }}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  )
}

/**
 * Cycles smoothly through a list of short role phrases.
 */
export function RotatingText({ items = [], intervalMs = 2600, className = '' }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (items.length <= 1) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [items.length, intervalMs])

  if (items.length === 0) return null

  return (
    <span className={`rotating-text ${className}`.trim()}>
      <span key={items[index]} className="rotating-text__item shiny-text">
        {items[index]}
      </span>
    </span>
  )
}
