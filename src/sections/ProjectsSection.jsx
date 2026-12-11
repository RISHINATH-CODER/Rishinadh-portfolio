import React from 'react'
import { ArrowUpRight, BookOpen, CheckCircle2, Lock, ShieldCheck } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { Reveal, SpotlightCard, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'

const iconByProjectId = {
  defencreation: ShieldCheck,
  surakshithnet: Lock,
  yuvamitra: BookOpen,
}

export function ProjectsSection({ onSelectProject }) {
  const surakshithNet = projects.find((p) => p.id === 'surakshithnet')
  const yuvaMitra = projects.find((p) => p.id === 'yuvamitra')

  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <div className="section-kicker">03 / PROJECTS &amp; INNOVATIONS</div>
          <div className="section-header-row">
            <h2 className="section-title">
              Ideas in <span className="gradient-text">motion.</span>
            </h2>
            <p className="section-lead">
              Early-stage ventures, concepts, and MVP explorations—each clearly labeled by its
              current development stage. Select any card for a detailed breakdown.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="project-grid" stagger={0.09}>
          {projects.map((project) => {
            const Icon = iconByProjectId[project.id] || ShieldCheck
            const badgeToneClass =
              project.statusTone === 'mvp'
                ? 'status-badge--mvp'
                : project.statusTone === 'concept'
                  ? 'status-badge--concept'
                  : ''

            return (
              <StaggerItem key={project.id}>
                <SpotlightCard
                  as="article"
                  enableTilt
                  className="project-card"
                  onClick={() => onSelectProject(project)}
                >
                  <div>
                    <div className="project-card-top">
                      <span className="project-number">{project.number} / INITIATIVE</span>
                      <span className="icon-box" aria-hidden="true">
                        <Icon size={19} />
                      </span>
                    </div>

                    <div style={{ margin: '20px 0 14px' }}>
                      <span className={`status-badge ${badgeToneClass}`}>{project.status}</span>
                    </div>

                    <div className="project-type">{project.type}</div>
                    <h3>{project.name}</h3>
                    <p className="project-desc">{project.shortDesc}</p>
                  </div>

                  <div>
                    <div className="tag-row" style={{ marginBottom: 18 }}>
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="card-footer-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelectProject(project)
                      }}
                    >
                      <span>Inspect architecture &amp; scope</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            )
          })}
        </StaggerGrid>

        {/* Dedicated Concept Spotlights for SurakshithNet & YuvaMitra */}
        <div className="spotlight-grid">
          {[surakshithNet, yuvaMitra].filter(Boolean).map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <SpotlightCard className="spotlight-card">
                <div className="spotlight-head">
                  <div>
                    <div className="project-type">PRODUCT SPOTLIGHT · {item.type}</div>
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 22 }}>
                      {item.name}
                    </h3>
                  </div>
                  <span
                    className={`status-badge ${
                      item.statusTone === 'mvp' ? 'status-badge--mvp' : 'status-badge--concept'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="about-copy" style={{ fontSize: 14 }}>
                  {item.overview}
                </p>
                <ul className="spotlight-list">
                  {item.focusAreas.map((area) => (
                    <li key={area}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

