import { Link } from 'react-router-dom'
import { Github, Linkedin, Twitter, Mail, Terminal, Heart } from 'lucide-react'
import { personalInfo, socialLinks } from '../../data/portfolio'

const footerLinks = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Skills', href: '/skills' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' },
]

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4 w-fit">
              <div className="w-8 h-8 rounded-lg bg-accent-violet/20 border border-accent-violet/40 flex items-center justify-center">
                <Terminal className="w-4 h-4 text-accent-violet-light" />
              </div>
              <span className="font-space font-bold text-text-primary">
                {personalInfo.name.split(' ')[0]}
                <span className="text-accent-violet-light">.</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Building intelligent systems and crafting digital experiences with a passion for AI and software engineering.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-space font-semibold text-text-primary text-sm mb-4">Navigation</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-text-muted hover:text-accent-violet-light text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-space font-semibold text-text-primary text-sm mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((s) => {
                const Icon = iconMap[s.icon]
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="p-2 rounded-lg border border-border-subtle text-text-muted hover:text-accent-violet-light hover:border-accent-violet/50 transition-all duration-200"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                  </a>
                )
              })}
            </div>
            <p className="mt-4 text-text-muted text-xs font-mono">
              {personalInfo.email}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-subtle pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs font-mono">
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-text-muted text-xs flex items-center gap-1.5">
            Built with <Heart className="w-3 h-3 text-accent-violet-light" fill="currentColor" /> using React, TypeScript & Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
