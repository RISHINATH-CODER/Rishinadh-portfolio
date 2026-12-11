import React, { useState } from 'react'
import { ArrowUpRight, Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { MagneticButton, Reveal, SpotlightCard } from '../components/MotionPrimitives'

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [senderName, setSenderName] = useState('')
  const [topic, setTopic] = useState('Defencreation / Collaboration')
  const [message, setMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const handleComposeSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[Portfolio] ${topic}${senderName ? ` — ${senderName}` : ''}`)
    const body = encodeURIComponent(
      `${senderName ? `From: ${senderName}\n` : ''}Topic: ${topic}\n\n${message || 'Hello Rishinadh,'}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-grid">
        <Reveal>
          <div>
            <div className="section-kicker">07 / CONTACT &amp; LINKS</div>
            <h2 className="section-title">
              Have an idea? <span className="gradient-text">Let&apos;s connect.</span>
            </h2>
            <p className="section-lead" style={{ marginTop: 18 }}>
              Open to thoughtful conversations on cybersecurity, digital safety, robotics, research
              collaborations, and India’s indigenous tech ecosystem.
            </p>

            <div className="contact-links">
              <MagneticButton className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Mail size={17} aria-hidden="true" />
                <span>Email directly</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </MagneticButton>

              <button type="button" className="social-pill" onClick={handleCopyEmail}>
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copied ? 'Email copied' : profile.email}</span>
              </button>
            </div>

            <div className="contact-links" style={{ marginTop: 14 }}>
              <a className="social-pill" href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>

              <a className="social-pill" href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SpotlightCard className="contact-form-card">
            <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: 21 }}>
              Draft a direct message
            </h3>
            <p style={{ margin: '0 0 18px', fontSize: 13, color: 'var(--text-muted)' }}>
              Opens your default mail client pre-addressed to {profile.name}.
            </p>

            <form className="form-grid" onSubmit={handleComposeSubmit}>
              <div>
                <label className="field-label" htmlFor="contact-name">
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  className="field-input"
                  type="text"
                  placeholder="Enter your name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="contact-topic">
                  TOPIC
                </label>
                <select
                  id="contact-topic"
                  className="field-input"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option value="Defencreation / Collaboration">Defencreation / Collaboration</option>
                  <option value="SurakshithNet">SurakshithNet</option>
                  <option value="YuvaMitra">YuvaMitra</option>
                  <option value="Cybersecurity & Research">Cybersecurity &amp; Research</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="field-label" htmlFor="contact-message">
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  className="field-textarea"
                  placeholder="Share context or what you'd like to discuss..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={16} aria-hidden="true" />
                <span>Compose email</span>
              </button>
            </form>
            <p className="form-note">
              Note: Replace the placeholder contact links in <code>src/data/portfolioData.js</code>{' '}
              before publishing live.
            </p>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}

