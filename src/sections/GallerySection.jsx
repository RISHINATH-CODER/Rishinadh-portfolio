import React, { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { galleryCategories, galleryItems } from '../data/galleryData'
import { Reveal } from '../components/MotionPrimitives'
import { GalleryCard } from '../components/GalleryCard'
import { GalleryLightbox } from '../components/GalleryLightbox'

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)
  const triggerElRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return galleryItems
    return galleryItems.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const categoryCounts = useMemo(() => {
    const counts = { All: galleryItems.length }
    for (const item of galleryItems) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [])

  const handleOpenItem = (item, triggerEl) => {
    triggerElRef.current = triggerEl
    setSelectedItem(item)
  }

  return (
    <section className="section" id="gallery">
      <div className="container">
        <Reveal>
          <div className="section-kicker">VISUAL ARCHIVE · GALLERY</div>
          <div className="section-header-row">
            <h2 className="section-title">
              Beyond the Code — <span className="gradient-text">My Journey</span>
            </h2>
            <p className="section-lead">
              A visual log of my path as a technology entrepreneur, founder of Defencreation,
              cybersecurity enthusiast, and researcher. Currently showing clearly labeled demo
              placeholders until real photographs are added.
            </p>
          </div>
        </Reveal>

        <div className="gallery-filters" role="group" aria-label="Filter gallery by category">
          {galleryCategories.map((category) => {
            const isActive = activeCategory === category
            const count = categoryCounts[category] || 0
            return (
              <button
                key={category}
                type="button"
                className={`gallery-filter-btn ${isActive ? 'is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'galleryFilterPill'}
                    className="gallery-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="gallery-filter-label">
                  {category}
                  <span className="gallery-filter-count">{count}</span>
                </span>
              </button>
            )
          })}
        </div>

        <motion.div layout={!prefersReduced} className="gallery-masonry">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={idx}
                onOpen={handleOpenItem}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="gallery-footnote">
          Note: All images currently displayed in this section are labeled demo placeholders stored
          in <code>public/images/gallery/</code> and ready to be replaced with your own photographs.
        </p>
      </div>

      <GalleryLightbox
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onSelect={setSelectedItem}
        returnFocusEl={triggerElRef.current}
      />
    </section>
  )
}
