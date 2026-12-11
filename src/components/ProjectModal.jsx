import React, { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react'

export function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined
    const previousFocus = document.activeElement
    closeBtnRef.current?.focus()

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus()
      }
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="modal-header">
              <div>
                <div className="project-type">
                  {project.number} · {project.type}
                </div>
                <h3 id="project-modal-title" style={{ margin: '4px 0 10px', fontSize: 30 }}>
                  {project.name}
                </h3>
                <span
                  className={`status-badge ${
                    project.statusTone === 'mvp'
                      ? 'status-badge--mvp'
                      : project.statusTone === 'concept'
                        ? 'status-badge--concept'
                        : ''
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                aria-label="Close project details"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-section">
              <h4>Overview</h4>
              <p>{project.overview}</p>
            </div>

            <div className="modal-section">
              <h4>Problem Context</h4>
              <p>{project.problemContext}</p>
            </div>

            <div className="modal-section">
              <h4>Current Stage</h4>
              <p>{project.currentStage}</p>
            </div>

            <div className="modal-section">
              <h4>Key Focus Areas</h4>
              <ul className="spotlight-list">
                {project.focusAreas.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="tag-row" style={{ marginTop: 22 }}>
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a className="btn btn-primary" href="#contact" onClick={onClose}>
                Discuss {project.name} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

