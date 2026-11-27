import { useEffect, useRef } from 'react'
import { aboutContent } from '../data/about.js'
import { initAboutMotion } from '../animations/phase5Motion.js'

export default function AboutSection() {
  const sectionRef = useRef(null)

  useEffect(() => initAboutMotion(sectionRef.current), [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section relative isolate overflow-hidden"
      aria-labelledby="about-title"
    >
      <div className="work-grain" aria-hidden="true" />
      <div className="about-backdrop-orbit" aria-hidden="true" />

      <div className="work-shell">
        <div className="work-topline flex items-center justify-between">
          <span className="work-index">05 <i>—</i> ABOUT</span>
          <span className="work-intro-copy">{aboutContent.kicker}</span>
          <span className="work-count">CREATIVE DEVELOPER <i>✳</i></span>
        </div>

        <header className="about-heading-wrap">
          <p className="work-kicker about-reveal">
            <span /> {aboutContent.kicker}
          </p>
          <h2 id="about-title" className="about-heading about-reveal">
            <span className="about-heading-line">{aboutContent.headingLead}</span>
            <span className="about-heading-line about-heading-accent">{aboutContent.headingAccent}</span>
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-bio-col">
            <p className="about-intro about-reveal">{aboutContent.intro}</p>
            <p className="about-focus-note about-reveal">{aboutContent.focusNote}</p>

            <div className="about-interests about-reveal">
              <span className="about-sublabel">CURRENTLY EXPLORING</span>
              <ul className="about-interest-list" aria-label="Areas of interest">
                {aboutContent.interests.map((interest) => (
                  <li key={interest} className="about-interest-item">
                    <span className="about-interest-dot" aria-hidden="true">✳</span>
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-approach-col" aria-label="Working approach">
            <span className="about-sublabel about-reveal">WORKING APPROACH</span>
            <ol className="approach-list">
              {aboutContent.approaches.map((item) => (
                <li key={item.number} className="approach-row">
                  <span className="approach-index" aria-hidden="true">{item.number}</span>
                  <div className="approach-body">
                    <h3 className="approach-title">{item.title}</h3>
                    <p className="approach-desc">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
