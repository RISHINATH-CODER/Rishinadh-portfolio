import React from 'react'
import { Award, Code2 } from 'lucide-react'
import { journeyTimeline, researchFocus } from '../data/portfolioData'
import { Reveal, SpotlightCard } from '../components/MotionPrimitives'

export function JourneyResearchSection() {
  return (
    <section className="section" id="journey">
      <div className="container">
        <Reveal>
          <div className="section-kicker">06 / RESEARCH, JOURNEY &amp; MILESTONES</div>
          <div className="section-header-row">
            <h2 className="section-title">
              Progress over <span className="gradient-text">perfection.</span>
            </h2>
            <p className="section-lead">
              An ongoing build log—learning through first-principles research, technical
              experimentation, and disciplined execution.
            </p>
          </div>
        </Reveal>

        <div className="journey-layout">
          <Reveal delay={0.08}>
            <div className="timeline">
              {journeyTimeline.map((item) => (
                <div className="timeline-item" key={item.stage}>
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-stage">{item.stage}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="research-column">
            <Reveal delay={0.12}>
              <SpotlightCard className="research-card">
                <div className="vision-card-head">
                  <span className="icon-box" aria-hidden="true">
                    <Code2 size={20} />
                  </span>
                  <h3 style={{ margin: 0 }}>Active Focus</h3>
                </div>
                <p>{researchFocus.currentFocus}</p>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="glass-card credentials-box">
                <div className="vision-card-head" style={{ marginBottom: 6 }}>
                  <span className="icon-box icon-box--cyan" aria-hidden="true">
                    <Award size={19} />
                  </span>
                  <h4 style={{ margin: 0 }}>Certificates &amp; Verified Achievements</h4>
                </div>
                <p>{researchFocus.credentialsNote}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

