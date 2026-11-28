import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Github, ExternalLink, Calendar, Tag, Code2 } from 'lucide-react'
import { projects } from '../data/portfolio'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="pt-32 pb-20 text-center">
        <Code2 className="w-16 h-16 mx-auto text-text-muted mb-4 opacity-30" />
        <h1 className="font-space font-bold text-3xl text-text-primary mb-4">Project Not Found</h1>
        <p className="text-text-muted mb-8">This project doesn't exist or has been removed.</p>
        <Link to="/projects" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> All Projects
        </Link>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary text-sm mb-10 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        {/* Hero visual */}
        <div className={`relative h-56 md:h-72 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-8 overflow-hidden`}>
          <div className="absolute inset-0 opacity-20 bg-grid" />
          <Code2 className="w-16 h-16 text-white/20" />
          {project.featured && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-accent-violet/20 border border-accent-violet/30 text-accent-violet-light">
                Featured Project
              </span>
            </div>
          )}
        </div>

        {/* Title & meta */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-xs font-mono text-text-muted">{project.category}</span>
            <span className="text-text-muted">·</span>
            <span className="flex items-center gap-1 text-xs font-mono text-text-muted">
              <Calendar className="w-3 h-3" /> {project.year}
            </span>
            <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${
              project.status === 'Completed'
                ? 'text-accent-lime bg-accent-lime/10 border-accent-lime/20'
                : project.status === 'In Progress'
                ? 'text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20'
                : 'text-text-muted bg-bg-secondary border-border-subtle'
            }`}>
              {project.status}
            </span>
          </div>

          <h1 className="font-space font-bold text-3xl md:text-4xl text-text-primary mb-4">{project.title}</h1>
          <p className="text-text-secondary text-lg leading-relaxed">{project.shortDescription}</p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3 mb-10">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center gap-2 text-sm">
              <Github className="w-4 h-4" /> View on GitHub
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 text-sm">
              <ExternalLink className="w-4 h-4" /> Live Demo
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Description */}
          <div className="md:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-space font-semibold text-text-primary text-xl mb-4">About This Project</h2>
              {project.description.split('\n\n').map((para, i) => (
                <p key={i} className="text-text-secondary leading-relaxed mb-3">{para}</p>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-space font-semibold text-text-primary text-sm mb-4 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-accent-violet-light" /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="skill-badge text-xs">{tech}</span>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-space font-semibold text-text-primary text-sm mb-4 flex items-center gap-2">
                <Tag className="w-4 h-4 text-accent-cyan" /> Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono text-text-muted px-2 py-1 rounded-md bg-bg-secondary border border-border-subtle">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Navigate */}
        <div className="mt-12 pt-8 border-t border-border-subtle">
          <Link to="/projects" className="btn-secondary inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="w-4 h-4" /> All Projects
          </Link>
        </div>
      </div>
    </div>
  )
}
