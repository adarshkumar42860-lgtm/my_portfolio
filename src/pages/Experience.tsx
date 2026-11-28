import { Link } from 'react-router-dom'
import { Briefcase, Calendar, MapPin, ChevronRight, Plus } from 'lucide-react'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12">
          <span className="section-label block mb-3">— Experience</span>
          <h1 className="section-title mb-4">
            Professional <span className="text-gradient">Journey</span>
          </h1>
          <p className="text-text-secondary max-w-2xl">
            My professional experiences, internships, and contributions. Add your real experience to{' '}
            <code className="text-accent-cyan text-xs bg-bg-card px-1.5 py-0.5 rounded">src/data/portfolio.ts</code>
          </p>
        </div>

        {experience.length === 0 ? (
          /* Empty state */
          <div className="glass-card glow-border rounded-2xl p-12 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center mb-5">
              <Briefcase className="w-8 h-8 text-accent-violet-light" />
            </div>
            <h2 className="font-space font-semibold text-text-primary text-xl mb-3">Building My Career Path</h2>
            <p className="text-text-muted max-w-md mx-auto text-sm leading-relaxed mb-6">
              I'm actively seeking internships and opportunities to gain professional experience. My journey in tech is just beginning — stay tuned for updates!
            </p>
            <div className="glass-card rounded-xl p-5 border border-accent-cyan/20 max-w-sm mx-auto text-left mb-6">
              <p className="text-xs font-mono text-accent-cyan mb-2">// How to add experience</p>
              <p className="text-xs text-text-muted">
                Open <code className="text-accent-violet-light">src/data/portfolio.ts</code> and add entries to the <code className="text-accent-violet-light">experience</code> array.
              </p>
            </div>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Open to Opportunities <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          /* Timeline */
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent-violet/50 via-accent-cyan/30 to-transparent" />

            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-16">
                  {/* Dot */}
                  <div className="absolute left-4 top-6 w-4 h-4 rounded-full border-2 border-accent-violet bg-bg-primary shadow-glow-sm" />

                  <div className="glass-card glow-border rounded-2xl p-6 hover:border-accent-violet/30 transition-all duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-space font-semibold text-text-primary text-lg">{exp.title}</h3>
                        <p className="text-accent-violet-light font-medium text-sm">{exp.company}</p>
                      </div>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-accent-lime/10 border border-accent-lime/20 text-accent-lime">
                          Current
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs text-text-muted font-mono mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {exp.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {exp.location}
                      </span>
                      <span className="capitalize px-2 py-0.5 rounded bg-bg-secondary border border-border-subtle">
                        {exp.type}
                      </span>
                    </div>

                    <p className="text-text-secondary text-sm mb-4 leading-relaxed">{exp.description}</p>

                    <ul className="space-y-1.5 mb-4">
                      {exp.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                          <span className="text-accent-violet mt-0.5 flex-shrink-0">▸</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.techStack.map((tech) => (
                        <span key={tech} className="skill-badge text-xs">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* What I'm looking for */}
        <div className="mt-16 glass-card rounded-2xl p-8 border border-accent-violet/20">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center flex-shrink-0">
              <Plus className="w-5 h-5 text-accent-violet-light" />
            </div>
            <div>
              <h3 className="font-space font-semibold text-text-primary text-lg mb-2">Open to Opportunities</h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                I'm actively looking for <strong className="text-text-primary">internships</strong>, <strong className="text-text-primary">entry-level roles</strong>, and <strong className="text-text-primary">collaborative projects</strong> in Software Development, AI/ML Engineering, and related fields.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {['Software Development Intern', 'AI/ML Intern', 'Open Source Collaboration', 'Research Projects'].map((role) => (
                  <span key={role} className="skill-badge">{role}</span>
                ))}
              </div>
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2 text-sm">
                Get In Touch <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
