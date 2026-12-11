/**
 * Subtle crimson-and-obsidian ambient aurora backdrop for the Hero section.
 * Uses GPU-composited transforms and pauses automatically under prefers-reduced-motion.
 */
export default function AuroraBackground() {
  return (
    <div className="aurora" aria-hidden="true">
      <div className="aurora__layer aurora__layer--one" />
      <div className="aurora__layer aurora__layer--two" />
      <div className="aurora__grid" />
    </div>
  )
}
