import { certifications } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SpotlightCard from './SpotlightCard.jsx'

function CertificateCard({ cert }) {
  return (
    <SpotlightCard className="cert-card">
      <span className="cert-badge mono">Credential</span>
      <div className="cert-name">{cert.name}</div>
      <div className="cert-issuer">{cert.issuer}</div>
    </SpotlightCard>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" className="section-alt">
      <div className="wrap">
        <Reveal className="head-row">
          <div>
            <div className="kicker">
              <span className="rule" />
              Certifications
            </div>
            <h2>Certificates Gained</h2>
          </div>
        </Reveal>

        <Reveal delay={80} className="cert-grid">
          {certifications.map((cert, i) => (
            <CertificateCard key={i} cert={cert} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
