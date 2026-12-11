import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Bot, BrainCircuit, Radar, ShieldAlert } from 'lucide-react'
import { techInterests } from '../data/portfolioData'
import { Reveal, SpotlightCard } from '../components/MotionPrimitives'

const iconMap = {
  cybersecurity: ShieldAlert,
  defence: Radar,
  robotics: Bot,
  ai: BrainCircuit,
}

export function InterestsSection() {
  const [activeId, setActiveId] = useState(techInterests[0].id)
  const prefersReduced = useReducedMotion()
  const activeDomain = techInterests.find((item) => item.id === activeId) || techInterests[0]

  return (
    <section className="section" id="interests">
      <div className="container">
        <Reveal>
          <div className="section-kicker">04 / CYBERSECURITY &amp; FUTURE TECH</div>
          <div className="section-header-row">
            <h2 className="section-title">
              Domains of <span className="gradient-text">long-term focus.</span>
            </h2>
            <p className="section-lead">
              Distinguishing active exploration from long-horizon strategic research across
              security, autonomous hardware, artificial intelligence, and digital sovereignty.
            </p>
          </div>
        </Reveal>

        <div className="interests-tabs" role="tablist" aria-label="Technology focus areas">
          {techInterests.map((item) => {
            const Icon = iconMap[item.id] || ShieldAlert
            const isSelected = item.id === activeId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${item.id}`}
                className={`tab-btn ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeDomain.id}
            role="tabpanel"
            id={`panel-${activeDomain.id}`}
            aria-labelledby={`tab-${activeDomain.id}`}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="interest-panel">
              <div>
                <span className="founder-pill">{activeDomain.kicker}</span>
                <h3>{activeDomain.title}</h3>
                <p>{activeDomain.description}</p>
              </div>

              <div className="focus-points">
                {activeDomain.points.map((pt) => (
                  <div className="focus-point" key={pt.title}>
                    <strong>{pt.title}</strong>
                    <span>{pt.detail}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

