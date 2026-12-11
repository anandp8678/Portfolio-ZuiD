import { profile, isValidUrl } from '../data/content.js'
import { IconMail, IconGitHub, IconLinkedIn } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <section id="contact" className="section-alt">
      <Reveal className="wrap contact-inner">
        <div className="kicker">
          <span className="rule" />
          Get in touch
        </div>
        <h2>Let&apos;s build something meaningful.</h2>
        <div className="contact-row">
          <p className="lede">
            Open to internships, collaborative projects, and conversations about web, security, or design. Reach out —
            I read everything.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <IconMail />
              {profile.email}
            </a>
            {isValidUrl(profile.github) && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <IconGitHub />
                {profile.github.replace('https://', '')}
              </a>
            )}
            {isValidUrl(profile.linkedin) && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <IconLinkedIn />
                {profile.linkedin.replace('https://', '')}
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
