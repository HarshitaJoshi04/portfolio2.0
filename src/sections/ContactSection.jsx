import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Send } from 'lucide-react'
import MagneticButton from '../components/MagneticButton.jsx'
import { contactContent } from '../data/contact.js'
import { initContactMotion } from '../animations/phase5Motion.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values) {
  const errors = {}
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).'
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message (at least 10 characters).'
  }
  return errors
}

export default function ContactSection() {
  const sectionRef = useRef(null)
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', note: '' })

  useEffect(() => initContactMotion(sectionRef.current), [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
    if (status.state !== 'idle') setStatus({ state: 'idle', note: '' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateForm(values)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus({ state: 'error', note: 'Please fix the highlighted fields above.' })
      return
    }

    const endpoint = contactContent.formEndpoint?.trim()
    if (endpoint) {
      setStatus({ state: 'submitting', note: 'Sending message…' })
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!response.ok) throw new Error(`Request failed (${response.status})`)
        setValues({ name: '', email: '', subject: '', message: '' })
        setStatus({ state: 'submitted', note: 'Message delivered. Thank you for reaching out.' })
      } catch {
        setStatus({
          state: 'error',
          note: `Could not reach the form endpoint. You can email me directly at ${contactContent.email}.`,
        })
      }
      return
    }

    const bodyText = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    const mailtoUrl = `mailto:${contactContent.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(bodyText)}`
    window.location.href = mailtoUrl
    setStatus({
      state: 'handoff',
      note: `Opening your email client with a draft to ${contactContent.email}.`,
    })
  }

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="contact-section relative isolate overflow-hidden"
      aria-labelledby="contact-title"
    >
      <div className="work-grain" aria-hidden="true" />
      <div className="contact-backdrop-orbit" aria-hidden="true" />
      <div className="contact-glow" aria-hidden="true" />

      <div className="work-shell">
        <div className="work-topline flex items-center justify-between">
          <span className="work-index">06 <i>—</i> CONTACT</span>
          <span className="work-intro-copy">Open for thoughtful<br />collaborations</span>
          <span className="work-count">{contactContent.location.toUpperCase()} · 2026</span>
        </div>

        <header className="contact-heading-wrap">
          <p className="work-kicker contact-reveal">
            <span /> {contactContent.kicker}
          </p>
          <div className="contact-title-row contact-reveal">
            <h2 id="contact-title" className="contact-heading">
              <span>{contactContent.headingLead}</span>{' '}
              <em>{contactContent.headingAccent}</em>
            </h2>
            <span className="contact-heading-arrow" aria-hidden="true">
              <ArrowUpRight size={34} strokeWidth={1.3} />
            </span>
          </div>
        </header>

        <div className="contact-grid">
          <div className="contact-info-col contact-reveal">
            <div className="contact-direct">
              <span className="about-sublabel">DIRECT EMAIL</span>
              <a
                href={`mailto:${contactContent.email}`}
                className="contact-email interactive"
                data-cursor="view"
                data-sound-click
              >
                {contactContent.email}
              </a>
            </div>

            <div className="contact-socials">
              <span className="about-sublabel">CONNECT</span>
              <ul className="social-links-list" aria-label="Social links">
                {contactContent.socials.map((item) => (
                  <li key={item.label} className="social-link-row">
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer noopener' : undefined}
                      className="social-link-item interactive"
                      data-cursor="view"
                      data-sound-click
                    >
                      <span className="social-link-name">{item.label}</span>
                      <span className="social-link-handle">{item.handle}</span>
                      <span className="social-link-arrow" aria-hidden="true">
                        <ArrowUpRight size={16} strokeWidth={1.5} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form
            className="contact-form contact-reveal"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Send a message"
          >
            <div className="contact-field-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && (
                  <span id="contact-name-error" className="contact-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && (
                  <span id="contact-email-error" className="contact-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Project inquiry, collaboration, or hello"
                value={values.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              />
              {errors.subject && (
                <span id="contact-subject-error" className="contact-error" role="alert">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me a little about what you're building…"
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && (
                <span id="contact-message-error" className="contact-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="contact-submit-row">
              <MagneticButton
                type="submit"
                className="contact-submit interactive"
                disabled={status.state === 'submitting'}
                data-cursor="view"
                data-sound-click
              >
                <span>{status.state === 'submitting' ? 'Sending…' : 'Send message'}</span>
                <Send size={15} strokeWidth={1.6} aria-hidden="true" />
              </MagneticButton>

              {status.note && (
                <p
                  className={`contact-status is-${status.state}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.note}
                </p>
              )}
            </div>
          </form>
        </div>

        <div className="contact-bottombar">
          <span>© 2026 Harshita Joshi — Creative Web Developer</span>
          <a href="#top" className="contact-top-link interactive" data-sound-click>
            Back to top <ArrowUp size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
