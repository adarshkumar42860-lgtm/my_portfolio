import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Download, Mail, MapPin, Sparkles,
  Github, ExternalLink, ChevronRight, Code2, Brain,
  Shield, Cloud, Cpu
} from 'lucide-react'
import { personalInfo, projects, skills } from '../data/portfolio'

// Animated orb/visual for hero right side
function HeroVisual() {
  return (
    <div className="relative w-full h-80 md:h-[480px] flex items-center justify-center select-none">
      {/* Outer orbit ring */}
      <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-accent-violet/15 animate-spin-slow" />
      {/* Middle orbit ring */}
      <div
        className="absolute w-56 h-56 md:w-72 md:h-72 rounded-full border border-accent-cyan/10"
        style={{ animation: 'spin 15s linear infinite reverse' }}
      />

      {/* Orbiting dots */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: i % 2 === 0 ? '#7c3aed' : '#06b6d4',
            top: '50%',
            left: '50%',
            transform: `rotate(${deg}deg) translateX(${i % 2 === 0 ? '130px' : '100px'}) translateY(-50%)`,
            boxShadow: i % 2 === 0 ? '0 0 8px #7c3aed' : '0 0 8px #06b6d4',
          }}
        />
      ))}

      {/* Core glowing orb */}
      <div className="relative w-44 h-44 md:w-56 md:h-56">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-violet/30 via-accent-purple/20 to-accent-cyan/20 blur-xl animate-pulse-glow" />
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-bg-card via-bg-secondary to-bg-primary border border-accent-violet/30 overflow-hidden" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center animate-float">
            <div className="relative w-24 h-24 md:w-28 md:h-28 mx-auto rounded-2xl overflow-hidden border-2 border-accent-violet/40 shadow-glow-violet mb-2 flex items-center justify-center bg-gradient-to-br from-accent-violet/30 to-accent-cyan/20">
              <Code2 className="w-10 h-10 text-accent-violet-light" />
            </div>
            <p className="text-xs font-mono text-text-muted">Adarsh Kumar</p>
          </div>
        </div>
      </div>

      {/* Floating tech badges */}
      {[
        { label: 'Python', x: '-right-2', y: 'top-12', color: 'violet' },
        { label: 'AI / ML', x: 'left-0', y: 'top-16', color: 'cyan' },
        { label: 'React', x: '-right-4', y: 'bottom-16', color: 'lime' },
        { label: 'GenAI', x: 'left-2', y: 'bottom-12', color: 'purple' },
      ].map((badge, i) => (
        <div
          key={i}
          className={`absolute ${badge.x} ${badge.y} px-3 py-1.5 rounded-full text-xs font-mono font-medium border animate-float`}
          style={{
            animationDelay: `${i * 1.5}s`,
            background: 'rgba(13,13,20,0.9)',
            borderColor:
              badge.color === 'violet'
                ? '#7c3aed40'
                : badge.color === 'cyan'
                ? '#06b6d440'
                : badge.color === 'lime'
                ? '#84cc1640'
                : '#a855f740',
            color:
              badge.color === 'violet'
                ? '#8b5cf6'
                : badge.color === 'cyan'
                ? '#22d3ee'
                : badge.color === 'lime'
                ? '#a3e635'
                : '#c084fc',
          }}
        >
          {badge.label}
        </div>
      ))}
    </div>
  )
}

// Typewriter effect for roles
function TypewriterRoles({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[index]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setIndex((prev) => (prev + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, index, roles])

  return (
    <span className="text-gradient font-space font-semibold">
      {displayed}
      <span className="animate-pulse text-accent-violet-light">|</span>
    </span>
  )
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
      })
    }
    const el = heroRef.current
    el?.addEventListener('mousemove', onMove)
    return () => el?.removeEventListener('mousemove', onMove)
  }, [])

  const featuredProjects = projects.filter((p) => p.featured)
  const topSkills = [
    ...skills.programming.slice(0, 4),
    ...skills.ai_ml.slice(0, 4),
    ...skills.web.slice(0, 3),
  ]

  const identityIcons = [
    { icon: Code2, label: 'Software Developer', color: 'text-accent-violet-light' },
    { icon: Brain, label: 'AI Engineer', color: 'text-accent-cyan' },
    { icon: Shield, label: 'Cybersecurity', color: 'text-accent-lime' },
    { icon: Cloud, label: 'Cloud', color: 'text-accent-purple' },
    { icon: Cpu, label: 'Systems', color: 'text-accent-cyan-light' },
  ]

  return (
    <div>
      {/* ═══════════ HERO ═══════════ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center pt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div
              style={{
                transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
                transition: 'transform 0.3s ease-out',
              }}
            >
              {/* Availability badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-lime/30 bg-accent-lime/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-accent-lime animate-pulse" />
                <span className="text-xs font-mono text-accent-lime">
                  {personalInfo.availability}
                </span>
              </div>

              {/* Name */}
              <h1 className="font-space font-bold text-4xl sm:text-5xl md:text-6xl text-text-primary mb-4 leading-tight">
                Hi, I'm{' '}
                <span className="text-gradient">{personalInfo.name}</span>
              </h1>

              {/* Typewriter role */}
              <div className="text-xl sm:text-2xl mb-6 h-9">
                <TypewriterRoles roles={personalInfo.roles} />
              </div>

              {/* Headline */}
              <p className="text-lg sm:text-xl font-space text-text-secondary leading-relaxed mb-4 max-w-xl">
                {personalInfo.tagline}
              </p>

              {/* Location */}
              <div className="flex items-center gap-1.5 text-text-muted text-sm mb-8">
                <MapPin className="w-4 h-4" />
                <span className="font-mono">{personalInfo.location}</span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3">
                <Link to="/projects" className="btn-primary flex items-center gap-2">
                  View Projects
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/about" className="btn-secondary flex items-center gap-2">
                  Explore My Journey
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Resume
                </a>
                <Link to="/contact" className="btn-secondary flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Contact
                </Link>
              </div>
            </div>

            {/* Right: Visual */}
            <div
              style={{
                transform: `translate(${-mousePos.x * 0.5}px, ${-mousePos.y * 0.5}px)`,
                transition: 'transform 0.4s ease-out',
              }}
            >
              <HeroVisual />
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent pointer-events-none" />
      </section>

      {/* ═══════════ IDENTITY PILLS ═══════════ */}
      <section className="py-10 border-y border-border-subtle bg-bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {identityIcons.map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border-subtle bg-bg-card glass-card"
              >
                <Icon className={`w-4 h-4 ${color}`} />
                <span className="text-sm font-medium text-text-secondary">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHO AM I ═══════════ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label block mb-3">— Who am I?</span>
              <h2 className="section-title mb-6">
                Building at the intersection of{' '}
                <span className="text-gradient">AI & Engineering</span>
              </h2>
              <p className="text-text-secondary leading-relaxed mb-6">
                {personalInfo.shortBio}
              </p>
              <p className="text-text-secondary leading-relaxed mb-8">
                I'm driven by curiosity and a passion for solving real-world problems through code. From building machine learning models to full-stack web apps, I thrive in environments where technology meets creativity.
              </p>
              <Link to="/about" className="btn-primary inline-flex items-center gap-2">
                More About Me <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Stats-less info panel */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Code2, title: 'Languages', desc: 'Python, C++, Java, JS/TS, SQL', color: 'accent-violet' },
                { icon: Brain, title: 'AI / ML', desc: 'Machine Learning, Generative AI, LLMs, NLP', color: 'accent-cyan' },
                { icon: Shield, title: 'Security', desc: 'Cybersecurity concepts & Linux security', color: 'accent-lime' },
                { icon: Cloud, title: 'Cloud', desc: 'AWS & GCP basics, Docker, DevOps', color: 'accent-purple' },
              ].map(({ icon: Icon, title, desc, color }) => (
                <div
                  key={title}
                  className="glass-card glow-border rounded-xl p-5 hover:border-accent-violet/30 transition-all duration-300"
                >
                  <div className={`w-10 h-10 rounded-lg bg-${color}/10 border border-${color}/20 flex items-center justify-center mb-3`}>
                    <Icon className={`w-5 h-5 text-${color}`} />
                  </div>
                  <h3 className="font-space font-semibold text-text-primary text-sm mb-1">{title}</h3>
                  <p className="text-text-muted text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FEATURED PROJECTS ═══════════ */}
      <section className="py-24 bg-bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="section-label block mb-3">— Featured Work</span>
              <h2 className="section-title">
                Selected <span className="text-gradient">Projects</span>
              </h2>
            </div>
            <Link to="/projects" className="btn-secondary inline-flex items-center gap-2 text-sm self-start sm:self-auto">
              All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.slice(0, 3).map((project) => (
              <Link
                to={`/projects/${project.slug}`}
                key={project.id}
                className="glass-card glow-border rounded-2xl overflow-hidden group hover:border-accent-violet/30 hover:shadow-glow-sm transition-all duration-300"
              >
                {/* Project visual */}
                <div className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                  <div className="absolute inset-0 opacity-30 bg-grid" />
                  <div className="relative text-center">
                    <Code2 className="w-10 h-10 text-white/40 mx-auto mb-2" />
                    <span className="text-xs font-mono text-white/30">{project.category}</span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-accent-violet/20 border border-accent-violet/30 text-accent-violet-light">
                      Featured
                    </span>
                  </div>
                </div>

                {/* Project info */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-text-muted">{project.category}</span>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                      project.status === 'Completed'
                        ? 'text-accent-lime bg-accent-lime/10 border border-accent-lime/20'
                        : project.status === 'In Progress'
                        ? 'text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20'
                        : 'text-text-muted bg-bg-secondary border border-border-subtle'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <h3 className="font-space font-semibold text-text-primary text-lg mb-2 group-hover:text-accent-violet-light transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-muted text-sm mb-4 leading-relaxed">{project.shortDescription}</p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="skill-badge text-xs">{tech}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-text-muted hover:text-accent-violet-light transition-colors"
                        aria-label="GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-text-muted hover:text-accent-cyan transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <span className="ml-auto flex items-center gap-1 text-xs text-text-muted group-hover:text-accent-violet-light transition-colors">
                      Details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SKILLS PREVIEW ═══════════ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label block mb-3">— Technologies</span>
            <h2 className="section-title mb-4">
              Skills & <span className="text-gradient">Tools</span>
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto text-sm">
              A snapshot of the technologies I work with. Always learning, always exploring.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {topSkills.map((skill) => (
              <span
                key={skill.name}
                className="skill-badge px-4 py-2 cursor-default hover:scale-105 transition-transform"
              >
                {skill.name}
              </span>
            ))}
          </div>

          <div className="text-center">
            <Link to="/skills" className="btn-secondary inline-flex items-center gap-2">
              View All Skills <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA SECTION ═══════════ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative glass-card glow-border rounded-3xl p-10 md:p-16 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-radial from-accent-violet/10 via-transparent to-transparent pointer-events-none" />
            <Sparkles className="w-10 h-10 text-accent-violet-light mx-auto mb-6" />
            <h2 className="font-space font-bold text-3xl md:text-4xl text-text-primary mb-4">
              Let's build something{' '}
              <span className="text-gradient">remarkable</span>
            </h2>
            <p className="text-text-secondary max-w-lg mx-auto mb-8 leading-relaxed">
              I'm open to internships, collaborations, and project opportunities. If you have an interesting problem to solve, let's talk.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Get In Touch
              </Link>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                GitHub Profile
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
