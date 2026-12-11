import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ChevronDown, Cpu, ShieldCheck } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { HeroNetworkCanvas } from '../components/HeroNetworkCanvas'
import { MagneticButton } from '../components/MotionPrimitives'

const EASE_OUT = [0.22, 1, 0.36, 1]

export function HeroSection() {
  const prefersReduced = useReducedMotion()

  const fadeUp = (delay) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE_OUT },
        }

  return (
    <section className="hero" id="home">
      <HeroNetworkCanvas />
      <div className="container hero-grid">
        <div>
          <motion.div className="eyebrow-badge" {...fadeUp(0.05)}>
            <span className="status-pulse" aria-hidden="true" />
            <span>{profile.eyebrow}</span>
          </motion.div>

          <motion.h1 className="hero-title" {...fadeUp(0.14)}>
            {profile.headlinePrefix}
            <br />
            <span className="gradient-text">{profile.headlineAccent}</span>
          </motion.h1>

          <motion.p className="hero-subtitle" {...fadeUp(0.22)}>
            {profile.subtitle}
          </motion.p>

          <motion.div className="hero-roles" {...fadeUp(0.28)}>
            {profile.roles.map((role) => (
              <span className="role-chip" key={role}>
                <span className="role-chip-dot" aria-hidden="true" />
                {role}
              </span>
            ))}
          </motion.div>

          <motion.div className="hero-actions" {...fadeUp(0.35)}>
            <MagneticButton className="btn btn-primary" href="#projects">
              Explore Defencreation &amp; Work <ArrowUpRight size={17} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton className="btn btn-ghost" href="#about">
              Founder profile <ChevronDown size={16} aria-hidden="true" />
            </MagneticButton>
          </motion.div>

          <motion.div className="hero-meta-strip" {...fadeUp(0.42)}>
            <span className="hero-meta-item">Cybersecurity &amp; Digital Safety</span>
            <span className="hero-meta-item">Robotics &amp; Autonomous Systems</span>
            <span className="hero-meta-item">AI &amp; Indigenous Tech</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: EASE_OUT }}
        >
          <div className="orbit-ring orbit-ring--one" />
          <div className="orbit-ring orbit-ring--two" />
          <div className="orbit-ring orbit-ring--three" />

          <div className="hero-core">
            <div className="hero-core-inner">
              R<span>.</span>
            </div>
          </div>

          <motion.div
            className="float-badge float-badge--top"
            animate={prefersReduced ? undefined : { y: [-4, 4, -4] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="float-badge-icon">
              <ShieldCheck size={17} />
            </span>
            <div>
              <strong>Security First</strong>
              <small>Digital safety &amp; sovereignty</small>
            </div>
          </motion.div>

          <motion.div
            className="float-badge float-badge--bottom"
            animate={prefersReduced ? undefined : { y: [4, -4, 4] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="float-badge-icon float-badge-icon--blue">
              <Cpu size={17} />
            </span>
            <div>
              <strong>Future Focused</strong>
              <small>Research · Build · Iterate</small>
            </div>
          </motion.div>

          <div className="visual-caption">IDEAS → ENGINEERING → SOVEREIGN IMPACT</div>
        </motion.div>
      </div>

      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  )
}

