import { useState } from 'react'
import { profile } from '../data/content.js'
import ReflectiveCard from './ReflectiveCard.jsx'

/**
 * Minimal interactive metallic profile card displaying Anand's portrait
 * across the card with a subtle location overlay.
 */
export default function ProfileCard() {
  const [imgFailed, setImgFailed] = useState(false)
  const hasImage = Boolean(profile.image) && !imgFailed

  return (
    <ReflectiveCard
      className="profile-card"
      theme="dark"
      webcam={false}
      tint="#e84660"
      metalness={1}
      roughness={0.3}
      blurStrength={6}
      shine={1.15}
      bevel={4}
      glare={0.6}
      width={320}
      height={460}
      radius={22}
      style={{
        '--rc-base': '#08080b',
        '--rc-rim': 'rgba(232, 70, 96, 0.34)',
        '--rc-rim-highlight': 'rgba(232, 70, 96, 0.58)',
        '--rc-shadow': '0 24px 48px -18px rgba(0, 0, 0, 0.92), 0 0 36px -10px rgba(232, 70, 96, 0.28)',
      }}
    >
      <div className="profile-card__frame">
        {hasImage ? (
          <img
            src={profile.image}
            alt={profile.name}
            className="profile-card__photo"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="profile-card__fallback" aria-label={profile.name}>
            <span>AP</span>
          </div>
        )}

        <div className="profile-card__overlay">
          <span className="profile-card__label">Based in</span>
          <span className="profile-card__loc">{profile.location}</span>
        </div>
      </div>
    </ReflectiveCard>
  )
}
