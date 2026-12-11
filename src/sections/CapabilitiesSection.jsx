import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { capabilities } from '../data/portfolioData'
import { Reveal } from '../components/MotionPrimitives'

export function CapabilitiesSection() {
  const [openIndex, setOpenIndex] = useState(capabilities[0].index)
  const prefersReduced = useReducedMotion()

  return (
    <section className="section" id="capabilities">
      <div className="container">
        <Reveal>
          <div className="section-kicker">05 / SKILLS &amp; CAPABILITIES</div>
          <div className="section-header-row">
            <h2 className="section-title">
              Where I <span className="gradient-text">explore &amp; build.</span>
            </h2>
            <p className="section-lead">
              A multidisciplinary foundation spanning software, cybersecurity, electronics, and
              product research. Expand any row for context.
            </p>
          </div>
        </Reveal>

        <div className="capabilities-list">
          {capabilities.map((cap) => {
            const isOpen = openIndex === cap.index
            const panelId = `capability-panel-${cap.index}`
            return (
              <div className={`capability-item ${isOpen ? 'is-open' : ''}`} key={cap.index}>
                <button
                  type="button"
                  className="capability-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : cap.index)}
                >
                  <span className="capability-index">{cap.index}</span>
                  <span className="capability-title">{cap.name}</span>
                  <span className="capability-summary">{cap.summary}</span>
                  <ChevronDown size={18} className="capability-chevron" aria-hidden="true" />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="capability-detail">
                        <p>{cap.detail}</p>
                        <div className="tag-row">
                          {cap.tags.map((tag) => (
                            <span className="tag" key={tag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

