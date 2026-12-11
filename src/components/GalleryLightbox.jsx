import React, { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react'

export function GalleryLightbox({ item, items, onClose, onSelect, returnFocusEl }) {
  const closeBtnRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const currentIndex = item ? items.findIndex((entry) => entry.id === item.id) : -1
  const hasMultiple = items.length > 1

  const showPrev = () => {
    if (!hasMultiple || currentIndex < 0) return
    const prevIndex = (currentIndex - 1 + items.length) % items.length
    onSelect(items[prevIndex])
  }

  const showNext = () => {
    if (!hasMultiple || currentIndex < 0) return
    const nextIndex = (currentIndex + 1) % items.length
    onSelect(items[nextIndex])
  }

  useEffect(() => {
    if (!item) return undefined
    closeBtnRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        showPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        showNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (returnFocusEl && typeof returnFocusEl.focus === 'function') {
        returnFocusEl.focus()
      }
    }
  }, [item, currentIndex, items.length])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          aria-describedby="lightbox-caption"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            className="lightbox-panel"
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="lightbox-toolbar">
              <div className="lightbox-meta-top">
                <span className="gallery-cat-pill">{item.category}</span>
                {hasMultiple && (
                  <span className="lightbox-counter">
                    {String(currentIndex + 1).padStart(2, '0')} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </span>
                )}
              </div>

              <div className="lightbox-controls">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      className="lightbox-icon-btn"
                      onClick={showPrev}
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="lightbox-icon-btn"
                      onClick={showNext}
                      aria-label="Next image"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="lightbox-icon-btn"
                  onClick={onClose}
                  aria-label="Close lightbox"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                className="lightbox-img"
              />
            </div>

            <div className="lightbox-info">
              <div className="lightbox-title-row">
                <h3 id="lightbox-title">{item.title}</h3>
                {item.date && (
                  <span className="gallery-card-date">
                    <Calendar size={13} aria-hidden="true" />
                    {item.date}
                  </span>
                )}
              </div>
              <p id="lightbox-caption">{item.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

