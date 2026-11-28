import { Link } from 'react-router-dom'
import { Download, Mail, Github, Linkedin, Twitter, GraduationCap, BookOpen } from 'lucide-react'
import { personalInfo, education, socialLinks } from '../data/portfolio'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
}

export default function About() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16">
          <span className="section-label block mb-3">— About Me</span>
          <h1 className="section-title mb-4">
            The person behind the <span className="text-gradient">code</span>
          </h1>
          <p className="text-text-secondary max-w-2xl">
            Get to know my background, interests, and what drives me in the world of technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Profile card */}
          <div className="lg:col-span-1">
            <div className="glass-card glow-border rounded-2xl p-6 sticky top-24">
              {/* Avatar Icon / Initials */}
              <div className="relative w-32 h-32 mx-auto mb-5">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-violet/50 to-accent-cyan/30 blur-md opacity-60 animate-pulse-glow" />
                <div className="relative w-32 h-32 rounded-2xl bg-gradient-to-br from-accent-violet/30 via-bg-card to-accent-cyan/20 border-2 border-accent-violet/40 shadow-glow-violet flex items-center justify-center">
                  <span className="font-space font-bold text-3xl text-gradient">
                    {personalInfo.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
              </div>

              <div className="text-center mb-5">
                <h2 className="font-space font-bold text-text-primary text-xl mb-1">{personalInfo.name}</h2>
                <p className="text-text-muted text-sm">{personalInfo.roles[0]}</p>
                <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full border border-accent-lime/30 bg-accent-lime/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-lime animate-pulse" />
                  <span className="text-xs font-mono text-accent-lime">{personalInfo.availability}</span>
                </div>
              </div>

              {/* Info list */}
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex items-center gap-2 text-text-secondary">
                  <Mail className="w-4 h-4 text-text-muted flex-shrink-0" />
                  <span className="font-mono text-xs truncate">{personalInfo.email}</span>
                </div>
                <div className="flex items-center gap-2 text-text-secondary">
                  <BookOpen className="w-4 h-4 text-text-muted flex-shrink-0" />
                  <span className="text-xs">{education[0]?.degree || 'B.Tech Computer Science'}</span>
                </div>
              </div>

              {/* Social links */}
              <div className="flex justify-center gap-2 mb-6">
                {socialLinks.map((s) => {
                  const Icon = iconMap[s.icon]
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="p-2 rounded-lg border border-border-subtle text-text-muted hover:text-accent-violet-light hover:border-accent-violet/50 transition-all"
                    >
                      {Icon && <Icon className="w-4 h-4" />}
                    </a>
                  )
                })}
              </div>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Right: Bio + Education */}
          <div className="lg:col-span-2 space-y-10">

            {/* Bio */}
            <div>
              <h2 className="font-space font-bold text-text-primary text-2xl mb-4">My Story</h2>
              {personalInfo.aboutBio.split('\n\n').map((para, i) => (
                <p key={i} className="text-text-secondary leading-relaxed mb-4">{para}</p>
              ))}
            </div>

            {/* Roles / Identity */}
            <div>
              <h2 className="font-space font-bold text-text-primary text-2xl mb-4">What I Do</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {personalInfo.roles.map((role) => (
                  <div key={role} className="glass-card rounded-xl px-4 py-3 border border-border-subtle flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-accent-violet flex-shrink-0" />
                    <span className="text-sm text-text-secondary">{role}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Interests */}
            <div>
              <h2 className="font-space font-bold text-text-primary text-2xl mb-4">Technical Interests</h2>
              <div className="flex flex-wrap gap-2">
                {[
                  'Python', 'C / C++', 'Java', 'Data Structures & Algorithms',
                  'Machine Learning', 'Artificial Intelligence', 'Generative AI',
                  'Large Language Models', 'Cybersecurity', 'Cloud Computing',
                  'Web Development', 'Backend Development', 'DevOps', 'Git & GitHub',
                ].map((interest) => (
                  <span key={interest} className="skill-badge">{interest}</span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="font-space font-bold text-text-primary text-2xl mb-6 flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-accent-violet-light" />
                Education
              </h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="glass-card glow-border rounded-2xl p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-space font-semibold text-text-primary text-lg">{edu.degree}</h3>
                        {edu.specialization && (
                          <p className="text-accent-violet-light text-sm font-medium">{edu.specialization}</p>
                        )}
                        <p className="text-text-secondary text-sm mt-1">{edu.institution}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono text-text-muted">{edu.duration}</span>
                        {edu.cgpa && (
                          <p className="text-xs font-mono text-accent-cyan mt-1">CGPA: {edu.cgpa}</p>
                        )}
                      </div>
                    </div>
                    <p className="text-text-muted text-sm leading-relaxed mb-3">{edu.description}</p>
                    <div className="space-y-1">
                      {edu.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-text-muted">
                          <span className="text-accent-violet mt-0.5">▸</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/projects" className="btn-primary inline-flex items-center gap-2">
                See My Projects
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
