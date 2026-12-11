import React from 'react'
import { principles, profile } from '../data/portfolioData'
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'

export function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <div className="section-kicker">01 / ABOUT ME</div>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={0.08}>
            <div className="portrait-frame">
              <div className="portrait-inner">
                <picture>
                  <img
                    src="../images/founder-portrait.jpg"
                    alt="Portrait of Rishinadh, Founder of Defencreation"
                    className="portrait-img"
                    width="740"
                    height="951"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "./images/img.png"
                    }}
                  />
                </picture>
                <div className="portrait-vignette" aria-hidden="true" />
                <div className="portrait-badge">
                  <div>
                    <strong>{profile.name}</strong>
                    <span>FOUNDER · DEFENCREATION</span>
                  </div>
                  <span>{profile.location.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="about-body">
              <h2 className="section-title">
                Curiosity is where <span className="gradient-text">every build begins.</span>
              </h2>
              <p className="about-lead">
                I’m {profile.name}—an aspiring technology entrepreneur, cybersecurity enthusiast, and
                technology researcher focused on solving meaningful real-world problems through
                disciplined engineering and thoughtful product design.
              </p>
              <p className="about-copy">
                My curiosity spans cybersecurity, digital safety, electronics, robotics, drones,
                and artificial intelligence. I enjoy understanding how complex systems work from
                first principles, identifying genuine human and security challenges, and shaping
                early ideas into structured prototypes.
              </p>
              <p className="about-copy">
                My long-term direction is to contribute to India’s technological self-reliance and
                digital sovereignty through responsible innovation, indigenous technology
                development, and purposeful ventures.
              </p>

              <StaggerGrid className="principles-grid" stagger={0.08}>
                {principles.map((item) => (
                  <StaggerItem key={item.code}>
                    <div className="principle-item">
                      <span>{item.code}</span>
                      <strong>{item.title}</strong>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

