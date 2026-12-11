import React, { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

/**
 * Lightweight cyber-constellation background canvas.
 * Automatically pauses when scrolled out of view and disables motion if reduced-motion is preferred.
 */
export function HeroNetworkCanvas() {
  const canvasRef = useRef(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = null
    let isVisible = true
    const maxNodes = window.innerWidth < 640 ? 22 : 38

    const nodes = Array.from({ length: maxNodes }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00032,
      vy: (Math.random() - 0.5) * 0.00032,
      r: 1.2 + Math.random() * 1.4,
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)
      const linkDist = Math.min(150, Math.max(95, width * 0.14))

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]
        if (!prefersReduced) {
          a.x += a.vx
          a.y += a.vy
          if (a.x <= 0.02 || a.x >= 0.98) a.vx *= -1
          if (a.y <= 0.02 || a.y >= 0.98) a.vy *= -1
        }

        const ax = a.x * width
        const ay = a.y * height

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j]
          const bx = b.x * width
          const by = b.y * height
          const dist = Math.hypot(ax - bx, ay - by)
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.22
            ctx.strokeStyle = `rgba(92, 180, 255, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.stroke()
          }
        }

        ctx.fillStyle = i % 4 === 0 ? 'rgba(76, 224, 232, 0.7)' : 'rgba(118, 178, 255, 0.55)'
        ctx.beginPath()
        ctx.arc(ax, ay, a.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      if (isVisible && !prefersReduced) {
        drawFrame()
        rafId = requestAnimationFrame(loop)
      }
    }

    resize()
    drawFrame()

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && !prefersReduced && rafId === null) {
          rafId = requestAnimationFrame(loop)
        } else if (!isVisible && rafId !== null) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      },
      { threshold: 0.05 }
    )

    observer.observe(canvas)
    window.addEventListener('resize', resize)
    if (!prefersReduced) {
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [prefersReduced])

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
}

