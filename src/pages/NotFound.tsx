import { Link } from 'react-router-dom'
import { Home, ArrowLeft, Terminal } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* Glitch-style 404 */}
        <div className="relative mb-8">
          <div className="font-space font-black text-9xl text-transparent select-none" style={{
            WebkitTextStroke: '1px rgba(124,58,237,0.3)',
          }}>
            404
          </div>
          <div className="absolute inset-0 font-space font-black text-9xl text-gradient opacity-60 blur-sm select-none flex items-center justify-center">
            404
          </div>
        </div>

        <div className="glass-card glow-border rounded-2xl p-8 mb-8">
          <div className="w-12 h-12 mx-auto rounded-xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center mb-4">
            <Terminal className="w-6 h-6 text-accent-violet-light" />
          </div>

          <h1 className="font-space font-bold text-2xl text-text-primary mb-3">
            Page Not Found
          </h1>
          <p className="text-text-secondary text-sm leading-relaxed mb-2">
            Looks like this page drifted into the void. The URL you entered doesn't exist or has been moved.
          </p>
          <code className="text-xs font-mono text-text-muted block mt-2 p-2 bg-bg-secondary rounded-lg border border-border-subtle">
            $ cd / # going back to safety...
          </code>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary flex items-center gap-2">
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-secondary flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}
