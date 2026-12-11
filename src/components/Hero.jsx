import { profile, isValidUrl } from '../data/content.js'
import { IconGitHub, IconLinkedIn, IconMail } from './Icons.jsx'
import AuroraBackground from './AuroraBackground.jsx'
import Magnet from './Magnet.jsx'
import ProfileCard from './ProfileCard.jsx'
import { BlurText, RotatingText } from './TextEffects.jsx'

export default function Hero() {
  const roles = [profile.role, 'Full-Stack Web Developer', 'Mobile & UI/UX Builder']

  return (
    <header className="hero" id="home">
      <AuroraBackground />

      <div className="wrap hero-grid">
        <div className="hero-intro">
          <div className="hero-eyebrow">
            <span className="rule" />
            <RotatingText items={roles} />
          </div>
          <h1>
            <BlurText text={profile.headline.line1} />
            {profile.headline.line2 && (
              <>
                <br />
                <span>{profile.headline.line2}</span>
              </>
            )}
          </h1>
          <p className="lede">{profile.lede}</p>

          <div className="hero-actions">
            <Magnet strength={0.22} padding={28}>
              <a href="#projects" className="btn btn-primary">
                View my work
              </a>
            </Magnet>
            <Magnet strength={0.18} padding={24}>
              <a href="#contact" className="btn btn-ghost">
                Get in touch
              </a>
            </Magnet>
          </div>

          <div className="hero-links">
            {isValidUrl(profile.github) && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <IconGitHub />
                GitHub
              </a>
            )}
            {isValidUrl(profile.linkedin) && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <IconLinkedIn />
                LinkedIn
              </a>
            )}
            <a href={`mailto:${profile.email}`}>
              <IconMail />
              Email
            </a>
          </div>
        </div>

        <div className="hero-card">
          <ProfileCard />
        </div>
      </div>

      <div className="scroll-cue">
        <span className="line" />
        Scroll
      </div>
    </header>
  )
}
