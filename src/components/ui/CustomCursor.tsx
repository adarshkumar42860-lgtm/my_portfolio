import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [dot, setDot] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    let frame: number

    const onMove = (e: MouseEvent) => {
      setDot({ x: e.clientX, y: e.clientY })
    }

    const animate = () => {
      setPos((prev) => ({
        x: prev.x + (dot.x - prev.x) * 0.12,
        y: prev.y + (dot.y - prev.y) * 0.12,
      }))
      frame = requestAnimationFrame(animate)
    }

    const onEnter = () => setHovering(true)
    const onLeave = () => setHovering(false)

    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    frame = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [dot.x, dot.y])

  return (
    <>
      {/* Outer ring (lagging) */}
      <div
        className={`fixed pointer-events-none z-[9999] rounded-full border transition-all duration-100 ${
          hovering
            ? 'w-10 h-10 border-accent-violet-light/80 bg-accent-violet/10'
            : 'w-6 h-6 border-accent-violet/50 bg-transparent'
        }`}
        style={{
          transform: `translate(${pos.x - (hovering ? 20 : 12)}px, ${pos.y - (hovering ? 20 : 12)}px)`,
          transition: 'width 0.2s, height 0.2s, background 0.2s, border-color 0.2s',
        }}
      />
      {/* Dot (exact) */}
      <div
        className="fixed pointer-events-none z-[9999] w-1.5 h-1.5 rounded-full bg-accent-violet-light"
        style={{
          transform: `translate(${dot.x - 3}px, ${dot.y - 3}px)`,
        }}
      />
    </>
  )
}
