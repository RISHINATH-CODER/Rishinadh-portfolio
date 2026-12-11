import React, { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const EASE_OUT = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 20, className = '' }) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerGrid({ children, className = '', stagger = 0.08 }) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_OUT },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Glass surface with subtle cursor-following radial glow and restrained 3D tilt on desktop pointers.
 */
export function SpotlightCard({
  children,
  className = '',
  enableTilt = false,
  onClick,
  as = 'div',
  ...rest
}) {
  const cardRef = useRef(null)
  const prefersReduced = useReducedMotion()
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el || e.pointerType === 'touch') return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--spot-x', `${x}px`)
    el.style.setProperty('--spot-y', `${y}px`)

    if (enableTilt && !prefersReduced) {
      const px = (x / rect.width - 0.5) * 2
      const py = (y / rect.height - 0.5) * 2
      setTilt({
        rotateX: Number((-py * 4).toFixed(2)),
        rotateY: Number((px * 4).toFixed(2)),
      })
    }
  }

  const handlePointerLeave = () => {
    if (enableTilt) {
      setTilt({ rotateX: 0, rotateY: 0 })
    }
  }

  const Tag = as

  return (
    <Tag
      ref={cardRef}
      className={`glass-card ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      style={
        enableTilt && !prefersReduced
          ? {
              transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            }
          : undefined
      }
      {...rest}
    >
      {children}
    </Tag>
  )
}

/**
 * Restrained magnetic button effect for primary desktop actions.
 */
export function MagneticButton({ children, className = '', href, onClick, type = 'button', ...rest }) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handlePointerMove = (e) => {
    if (prefersReduced || e.pointerType === 'touch' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8
    setOffset({ x: Number(dx.toFixed(1)), y: Number(dy.toFixed(1)) })
  }

  const reset = () => setOffset({ x: 0, y: 0 })
  const style =
    !prefersReduced && (offset.x !== 0 || offset.y !== 0)
      ? { transform: `translate(${offset.x}px, ${offset.y}px)` }
      : undefined

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={className}
        onPointerMove={handlePointerMove}
        onPointerLeave={reset}
        style={style}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      className={className}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={style}
      {...rest}
    >
      {children}
    </button>
  )
}

