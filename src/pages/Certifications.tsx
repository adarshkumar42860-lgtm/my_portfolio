import { Award, ExternalLink, Calendar, Shield, Plus } from 'lucide-react'
import { certifications } from '../data/portfolio'

export default function Certifications() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12">
          <span className="section-label block mb-3">— Certifications</span>
          <h1 className="section-title mb-4">
            Credentials & <span className="text-gradient">Achievements</span>
          </h1>
          <p className="text-text-secondary max-w-2xl">
            Certifications and credentials I've earned. Add yours to{' '}
            <code className="text-accent-cyan text-xs bg-bg-card px-1.5 py-0.5 rounded">src/data/portfolio.ts</code>
          </p>
        </div>

        {certifications.length === 0 ? (
          <div className="glass-card glow-border rounded-2xl p-12 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center mb-5">
              <Award className="w-8 h-8 text-accent-violet-light" />
            </div>
            <h2 className="font-space font-semibold text-text-primary text-xl mb-3">Certifications Coming Soon</h2>
            <p className="text-text-muted max-w-md mx-auto text-sm leading-relaxed mb-6">
              I'm currently working on gaining certifications in AI/ML, Cloud Computing, and Cybersecurity. Stay tuned!
            </p>
            <div className="glass-card rounded-xl p-5 border border-accent-cyan/20 max-w-sm mx-auto text-left">
              <p className="text-xs font-mono text-accent-cyan mb-2">// Add your certifications</p>
              <p className="text-xs text-text-muted">
                Open <code className="text-accent-violet-light">src/data/portfolio.ts</code> and add entries to the <code className="text-accent-violet-light">certifications</code> array.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="glass-card glow-border rounded-2xl p-6 hover:border-accent-violet/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-accent-violet-light" />
                  </div>
                  <div>
                    <h3 className="font-space font-semibold text-text-primary text-base mb-1">{cert.title}</h3>
                    <p className="text-accent-violet-light text-sm font-medium">{cert.issuer}</p>
                  </div>
                </div>

                <p className="text-text-muted text-sm leading-relaxed mb-4">{cert.description}</p>

                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="flex items-center gap-1 text-xs font-mono text-text-muted">
                    <Calendar className="w-3 h-3" /> {cert.date}
                  </span>
                  {cert.credentialId && (
                    <span className="flex items-center gap-1 text-xs font-mono text-text-muted">
                      <Shield className="w-3 h-3" /> ID: {cert.credentialId}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.tags.map((tag) => (
                    <span key={tag} className="skill-badge text-xs">{tag}</span>
                  ))}
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2 text-xs"
                  >
                    <ExternalLink className="w-3 h-3" /> Verify Credential
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {/* What I'm pursuing */}
        <div className="mt-16">
          <h2 className="font-space font-semibold text-text-primary text-xl mb-6 flex items-center gap-2">
            <Plus className="w-5 h-5 text-accent-lime" />
            Currently Pursuing
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: '[Certification Name]', provider: '[Provider, e.g., Google, AWS, Coursera]', area: 'AI / ML' },
              { name: '[Certification Name]', provider: '[Provider]', area: 'Cloud Computing' },
              { name: '[Certification Name]', provider: '[Provider]', area: 'Cybersecurity' },
            ].map((item, i) => (
              <div key={i} className="glass-card rounded-xl p-4 border border-dashed border-border-subtle">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-accent-lime animate-pulse" />
                  <span className="text-xs font-mono text-accent-lime">In Progress</span>
                </div>
                <p className="text-sm font-medium text-text-secondary mb-1">{item.name}</p>
                <p className="text-xs text-text-muted">{item.provider}</p>
                <span className="mt-2 inline-block text-xs font-mono text-text-muted px-2 py-0.5 rounded bg-bg-secondary border border-border-subtle">
                  {item.area}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-text-muted">
            * Update these placeholder entries in <code className="text-accent-cyan">src/data/portfolio.ts</code>
          </p>
        </div>
      </div>
    </div>
  )
}
