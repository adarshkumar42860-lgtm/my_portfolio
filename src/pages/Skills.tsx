import { useState } from 'react'
import { skills } from '../data/portfolio'

type SkillCategory = {
  label: string
  key: keyof typeof skills
  color: string
}

const categories: SkillCategory[] = [
  { label: 'Programming', key: 'programming', color: 'accent-violet' },
  { label: 'AI / ML', key: 'ai_ml', color: 'accent-cyan' },
  { label: 'Web Dev', key: 'web', color: 'accent-lime' },
  { label: 'Tools & DevOps', key: 'tools', color: 'accent-purple' },
  { label: 'Cloud & Security', key: 'cloud_security', color: 'accent-cyan-light' },
  { label: 'CS Fundamentals', key: 'cs_fundamentals', color: 'accent-violet-light' },
]

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-text-secondary font-medium">{name}</span>
        <span className="text-xs font-mono text-text-muted">{level}%</span>
      </div>
      <div className="h-1.5 bg-bg-secondary rounded-full overflow-hidden border border-border-subtle">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${level}%`,
            background: color === 'accent-violet'
              ? 'linear-gradient(90deg, #7c3aed, #8b5cf6)'
              : color === 'accent-cyan'
              ? 'linear-gradient(90deg, #06b6d4, #22d3ee)'
              : color === 'accent-lime'
              ? 'linear-gradient(90deg, #84cc16, #a3e635)'
              : color === 'accent-purple'
              ? 'linear-gradient(90deg, #a855f7, #c084fc)'
              : 'linear-gradient(90deg, #7c3aed, #06b6d4)',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>(categories[0])
  const currentSkills = skills[activeCategory.key]

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12">
          <span className="section-label block mb-3">— Skills</span>
          <h1 className="section-title mb-4">
            Technical <span className="text-gradient">Toolkit</span>
          </h1>
          <p className="text-text-secondary max-w-2xl">
            Technologies and tools I've worked with across software development, AI/ML, and cloud computing. Proficiency levels are self-assessed and reflect my current understanding.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                activeCategory.key === cat.key
                  ? 'bg-accent-violet text-white border-accent-violet shadow-glow-sm'
                  : 'border-border-subtle text-text-secondary hover:border-accent-violet/50 hover:text-text-primary glass-card'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills panel */}
        <div className="glass-card glow-border rounded-2xl p-6 md:p-8">
          <h2 className="font-space font-semibold text-text-primary text-xl mb-6">{activeCategory.label}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {(currentSkills as { name: string; level: number; category: string }[]).map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                color={activeCategory.color}
              />
            ))}
          </div>
        </div>

        {/* All-skill badges view */}
        <div className="mt-12">
          <h2 className="font-space font-semibold text-text-primary text-xl mb-6">All Technologies</h2>
          <div className="space-y-6">
            {categories.map((cat) => (
              <div key={cat.key}>
                <h3 className="text-xs font-mono text-text-muted uppercase tracking-widest mb-3">{cat.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {(skills[cat.key] as { name: string }[]).map((skill) => (
                    <span
                      key={skill.name}
                      className="skill-badge hover:scale-105 transition-transform cursor-default"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Note */}
        <div className="mt-10 glass-card rounded-xl p-5 border border-accent-cyan/20">
          <p className="text-sm text-text-muted">
            <span className="text-accent-cyan font-mono">Note:</span>{' '}
            Skill levels are self-assessed and represent my current confidence and experience. I'm always learning and improving. Add your actual skills in{' '}
            <code className="text-accent-cyan text-xs bg-bg-card px-1.5 py-0.5 rounded">src/data/portfolio.ts</code>
          </p>
        </div>
      </div>
    </div>
  )
}
