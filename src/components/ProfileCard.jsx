import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkBadge01Icon } from '@hugeicons/core-free-icons'
import { profile } from '../data/content.js'
import ReflectiveCard from './ReflectiveCard.jsx'

/**
 * Interactive metallic profile card wrapping React Bits' ReflectiveCard
 * with Anand's portrait, role, availability status, and a clean fallback.
 */
export default function ProfileCard() {
  const [imgFailed, setImgFailed] = useState(false)
  const hasImage = Boolean(profile.image) && !imgFailed

  return (
    <ReflectiveCard
      theme="dark"
      webcam={false}
      tint="#ffffff"
      metalness={1}
      roughness={0.3}
      blurStrength={6}
      shine={1}
      glare={0.5}
      width={320}
      height={460}
      radius={22}
    >
      <div className="reflective-card__header">
        <span className="reflective-card__badge">
          <HugeiconsIcon icon={CheckmarkBadge01Icon} size={16} strokeWidth={1.8} />
          {profile.cardBadge}
        </span>
        <span className="reflective-card__status">
          <span className="reflective-card__dot" />
          {profile.status}
        </span>
      </div>

      <div className="profile-card__frame">
        {hasImage ? (
          <img
            src={profile.image}
            alt={`${profile.name} portrait`}
            className="profile-card__photo"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="profile-card__fallback" aria-label={profile.name}>
            <span>AP</span>
            <small>Add public/profile.jpg</small>
          </div>
        )}
      </div>

      <div className="profile-card__meta">
        <h3 className="reflective-card__name">{profile.name}</h3>
        <p className="reflective-card__role">{profile.role}</p>
        <div className="profile-card__footer">
          <span className="reflective-card__label">Based in</span>
          <span className="profile-card__loc">{profile.location}</span>
        </div>
      </div>
    </ReflectiveCard>
  )
}
