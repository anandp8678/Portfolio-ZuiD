import { certifications } from '../data/content.js'
import { IconExternal } from './Icons.jsx'
import Reveal from './Reveal.jsx'

function CertificateCard({ cert }) {
  return (
    <div className="cert-card">
      <div className="cert-name">{cert.name}</div>
      <div className="cert-issuer">{cert.issuer}</div>
    </div>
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

        <Reveal
          delay={80}
          className="cert-grid"
          style={{ paddingInline: 0, maxWidth: 'var(--max)', marginInline: 'auto' }}
        >
          {certifications.map((cert, i) => (
            <CertificateCard key={i} cert={cert} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
