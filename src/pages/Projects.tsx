import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Github, ExternalLink, ArrowRight, Code2, Filter } from 'lucide-react'
import { projects } from '../data/portfolio'

const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12">
          <span className="section-label block mb-3">— Projects</span>
          <h1 className="section-title mb-4">
            My <span className="text-gradient">Work</span>
          </h1>
          <p className="text-text-secondary max-w-2xl">
            A collection of projects I've built, exploring AI, web development, systems programming, and more. Add your real projects to <code className="text-accent-cyan text-xs bg-bg-card px-1.5 py-0.5 rounded">src/data/portfolio.ts</code>
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2 mb-10 flex-wrap">
          <Filter className="w-4 h-4 text-text-muted" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-accent-violet text-white border-accent-violet shadow-glow-sm'
                  : 'border-border-subtle text-text-secondary hover:border-accent-violet/50 hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <Link
              to={`/projects/${project.slug}`}
              key={project.id}
              className="glass-card glow-border rounded-2xl overflow-hidden group hover:border-accent-violet/30 hover:shadow-glow-sm transition-all duration-300"
            >
              {/* Visual */}
              <div className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                <div className="absolute inset-0 opacity-20 bg-grid" />
                <Code2 className="w-10 h-10 text-white/30" />
                {project.featured && (
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-accent-violet/20 border border-accent-violet/30 text-accent-violet-light">
                      Featured
                    </span>
                  </div>
                )}
                <span className="absolute bottom-3 left-3 text-xs font-mono text-white/30">{project.year}</span>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-text-muted">{project.category}</span>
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

                <h3 className="font-space font-semibold text-text-primary text-lg mb-2 group-hover:text-accent-violet-light transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-muted text-sm mb-4 leading-relaxed">{project.shortDescription}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="skill-badge text-xs">{tech}</span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="skill-badge text-xs">+{project.techStack.length - 4}</span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-text-muted hover:text-accent-violet-light transition-colors"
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
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <span className="ml-auto flex items-center gap-1 text-xs text-text-muted group-hover:text-accent-violet-light transition-colors">
                    View <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-text-muted">
            <Code2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No projects in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
