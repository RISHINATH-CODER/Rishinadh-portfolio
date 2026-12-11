import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Calendar, Maximize2 } from 'lucide-react'

const EASE_OUT = [0.22, 1, 0.36, 1]

export function GalleryCard({ item, index, onOpen }) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.article
      layout={!prefersReduced}
      initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.42,
        delay: prefersReduced ? 0 : Math.min(index * 0.05, 0.25),
        ease: EASE_OUT,
      }}
      className={`gallery-card gallery-card--${item.aspect}`}
    >
      <button
        type="button"
        className="gallery-card-btn"
        onClick={(e) => onOpen(item, e.currentTarget)}
        aria-label={`Open image: ${item.title} (${item.category})`}
      >
        <div className="gallery-media">
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className="gallery-img"
          />
          <div className="gallery-overlay" aria-hidden="true">
            <div className="gallery-overlay-top">
              <span className="gallery-cat-pill">{item.category}</span>
              <span className="gallery-expand-icon">
                <Maximize2 size={15} />
              </span>
            </div>

            <div className="gallery-overlay-bottom">
              {item.isPlaceholder && (
                <span className="gallery-placeholder-tag">DEMO PLACEHOLDER</span>
              )}
              <h3 className="gallery-card-title">{item.title}</h3>
              <p className="gallery-card-caption">{item.caption}</p>
              {item.date && (
                <span className="gallery-card-date">
                  <Calendar size={12} />
                  {item.date}
                </span>
              )}
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  )
}

