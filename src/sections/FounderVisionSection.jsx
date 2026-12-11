import React from 'react'
import { Compass, Shield, Target } from 'lucide-react'
import { founderProfile } from '../data/portfolioData'
import { Reveal, SpotlightCard } from '../components/MotionPrimitives'

export function FounderVisionSection() {
  return (
    <section className="section" id="defencreation">
      <div className="container">
        <Reveal>
          <div className="section-kicker">02 / FOUNDER PROFILE &amp; VISION</div>
          <div className="section-header-row">
            <h2 className="section-title">
              Building <span className="gradient-text">Defencreation.</span>
            </h2>
            <p className="section-lead">
              An early-stage technology initiative anchored in practical digital safety, systems
              research, and long-term indigenous innovation.
            </p>
          </div>
        </Reveal>

        <div className="founder-layout">
          <Reveal delay={0.06}>
            <SpotlightCard className="founder-card">
              <div>
                <div className="founder-header">
                  <div>
                    <span className="founder-pill">
                      <Shield size={13} aria-hidden="true" />
                      {founderProfile.stage}
                    </span>
                    <h3 className="founder-org-title">{founderProfile.title}</h3>
                  </div>
                </div>
                <p className="about-copy" style={{ marginTop: 8 }}>
                  {founderProfile.summary}
                </p>
              </div>

              <div className="founder-pillars">
                {founderProfile.pillars.map((pillar) => (
                  <div className="mini-stat-box" key={pillar.title}>
                    <strong>{pillar.title}</strong>
                    <p>{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          <div className="vision-stack">
            <Reveal delay={0.12}>
              <SpotlightCard className="vision-card">
                <div className="vision-card-head">
                  <span className="icon-box" aria-hidden="true">
                    <Compass size={20} />
                  </span>
                  <h3>Long-Term Vision</h3>
                </div>
                <p>{founderProfile.vision}</p>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.18}>
              <SpotlightCard className="vision-card">
                <div className="vision-card-head">
                  <span className="icon-box icon-box--cyan" aria-hidden="true">
                    <Target size={20} />
                  </span>
                  <h3>Core Mission</h3>
                </div>
                <p>{founderProfile.mission}</p>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

