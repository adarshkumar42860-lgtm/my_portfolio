import { useState, useRef } from 'react'
import { Mail, MapPin, Github, Linkedin, Twitter, Send, MessageSquare } from 'lucide-react'
import { personalInfo, socialLinks } from '../data/portfolio'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
}

type FormState = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [state, setState] = useState<FormState>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('sending')

    // ─────────────────────────────────────────────────────────
    // EMAILJS INTEGRATION (optional)
    // 1. Install: npm install @emailjs/browser
    // 2. Sign up at https://emailjs.com
    // 3. Replace the values below with your actual keys:
    //
    // import emailjs from '@emailjs/browser'
    // const result = await emailjs.sendForm(
    //   'YOUR_SERVICE_ID',
    //   'YOUR_TEMPLATE_ID',
    //   formRef.current!,
    //   'YOUR_PUBLIC_KEY'
    // )
    // ─────────────────────────────────────────────────────────

    // Simulated delay for demo — replace with actual emailjs call
    await new Promise((r) => setTimeout(r, 1500))
    setState('success')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setState('idle'), 5000)
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12">
          <span className="section-label block mb-3">— Contact</span>
          <h1 className="section-title mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h1>
          <p className="text-text-secondary max-w-2xl">
            Have a project idea, an opportunity, or just want to say hi? I'd love to hear from you. I typically respond within 24-48 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Contact info sidebar */}
          <div className="space-y-6">
            {/* Info cards */}
            {[
              { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: MapPin, label: 'Location', value: personalInfo.location, href: undefined },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="glass-card glow-border rounded-xl p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-accent-violet-light" />
                  </div>
                  <span className="text-xs font-mono text-text-muted uppercase tracking-wider">{label}</span>
                </div>
                {href ? (
                  <a href={href} className="text-sm text-text-secondary hover:text-accent-violet-light transition-colors font-mono">
                    {value}
                  </a>
                ) : (
                  <p className="text-sm text-text-secondary font-mono">{value}</p>
                )}
              </div>
            ))}

            {/* Social links */}
            <div className="glass-card glow-border rounded-xl p-5">
              <p className="text-xs font-mono text-text-muted uppercase tracking-wider mb-4">Social Profiles</p>
              <div className="flex flex-col gap-3">
                {socialLinks.map((s) => {
                  const Icon = iconMap[s.icon]
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-text-secondary hover:text-accent-violet-light transition-colors group"
                    >
                      {Icon && <Icon className="w-4 h-4 text-text-muted group-hover:text-accent-violet-light transition-colors" />}
                      <span className="text-sm">{s.label}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card rounded-xl p-5 border border-accent-lime/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-accent-lime animate-pulse" />
                <span className="text-sm font-medium text-accent-lime">{personalInfo.availability}</span>
              </div>
              <p className="text-xs text-text-muted">
                I'm currently open to internship and collaboration opportunities. Feel free to reach out!
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass-card glow-border rounded-2xl p-6 md:p-8 space-y-5"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-accent-violet-light" />
                </div>
                <div>
                  <h2 className="font-space font-semibold text-text-primary text-lg">Send a Message</h2>
                  <p className="text-xs text-text-muted">I'll get back to you as soon as possible.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-text-muted mb-2 uppercase tracking-wider">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg bg-bg-secondary border border-border-subtle text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-violet/60 focus:bg-bg-primary transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-text-muted mb-2 uppercase tracking-wider">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-bg-secondary border border-border-subtle text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-violet/60 focus:bg-bg-primary transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-text-muted mb-2 uppercase tracking-wider">
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / Collaboration / Just saying hi!"
                  className="w-full px-4 py-3 rounded-lg bg-bg-secondary border border-border-subtle text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-violet/60 focus:bg-bg-primary transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-text-muted mb-2 uppercase tracking-wider">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, opportunity, or just say hello..."
                  className="w-full px-4 py-3 rounded-lg bg-bg-secondary border border-border-subtle text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-violet/60 focus:bg-bg-primary transition-all resize-none"
                />
              </div>

              {/* Status messages */}
              {state === 'success' && (
                <div className="p-4 rounded-lg bg-accent-lime/10 border border-accent-lime/20">
                  <p className="text-accent-lime text-sm font-medium">Message sent successfully! I'll get back to you soon.</p>
                </div>
              )}
              {state === 'error' && (
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <p className="text-red-400 text-sm">Something went wrong. Please try emailing me directly at {personalInfo.email}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={state === 'sending'}
                className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {state === 'sending' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-xs text-text-muted text-center">
                * Configure EmailJS in <code className="text-accent-cyan">Contact.tsx</code> to enable form submission.
                Until then, reach me directly at <a href={`mailto:${personalInfo.email}`} className="text-accent-violet-light">{personalInfo.email}</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
