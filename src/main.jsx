import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import './styles.css'
import { navItems, profile } from './data/portfolioData'
import { Navbar } from './components/Navbar'
import { ProjectModal } from './components/ProjectModal'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { FounderVisionSection } from './sections/FounderVisionSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { InterestsSection } from './sections/InterestsSection'
import { CapabilitiesSection } from './sections/CapabilitiesSection'
import { JourneyResearchSection } from './sections/JourneyResearchSection'
import { GallerySection } from './sections/GallerySection'
import { ContactSection } from './sections/ContactSection'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const ids = ['home', ...navItems.map((item) => item.id)]
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>

        <div className="cyber-grid-overlay" aria-hidden="true" />
        <div className="ambient-orb ambient-orb--blue" aria-hidden="true" />
        <div className="ambient-orb ambient-orb--cyan" aria-hidden="true" />

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <FounderVisionSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <InterestsSection />
          <CapabilitiesSection />
          <JourneyResearchSection />
          <GallerySection />
          <ContactSection />
        </main>

        <footer className="container footer">
          <a className="brand" href="#home">
            <span className="brand-mark" aria-hidden="true">
              R
            </span>
            <span>
              {profile.brand}
              <span className="brand-dot">.</span>
            </span>
          </a>
          <span>Defencreation · Built with purpose in {profile.location}.</span>
          <a className="footer-top-link" href="#home">
            BACK TO TOP ↑
          </a>
          <small>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </small>
        </footer>

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
