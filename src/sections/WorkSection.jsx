import { useEffect, useRef } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import ProjectDeck from '../components/ProjectDeck.jsx'
import { projects } from '../data/projects.js'
import { initWorkMotion } from '../animations/workMotion.js'
import '../styles/work-deck.css'

function splitWords(text) {
  return text.split('').map((character, index) => (
    <span aria-hidden="true" className="work-heading-mask" key={`${character}-${index}`}>
      <span className="work-heading-letter">{character === ' ' ? '\u00a0' : character}</span>
    </span>
  ))
}

export default function WorkSection() {
  const section = useRef(null)
  const count = String(projects.length).padStart(2, '0')

  useEffect(() => initWorkMotion(section.current), [])

  return (
    <section id="work" className="work-section relative isolate overflow-hidden" ref={section} aria-labelledby="work-title">
      <div className="work-grain" aria-hidden="true" />
      <div className="work-backdrop-orbit work-backdrop-orbit-one" aria-hidden="true" />
      <div className="work-backdrop-orbit work-backdrop-orbit-two" aria-hidden="true" />

      <div className="work-shell">
        <div className="work-topline flex items-center justify-between">
          <span className="work-index">02 <i>—</i> SELECTED WORK</span>
          <span className="work-intro-copy">Client &amp; independent<br />web builds</span>
          <span className="work-count">{count} PROJECTS <i>✳</i></span>
        </div>

        <header className="work-heading-wrap">
          <p className="work-kicker"><span /> Selected builds &amp; product engineering</p>
          <h2 id="work-title" className="work-heading">
            <span className="work-heading-line">{splitWords('Selected')}</span>
            <span className="work-heading-line work-heading-line-last">{splitWords('work')}<i>.</i></span>
          </h2>
          <p className="work-heading-note">Websites, full-stack apps<br />&amp; AI-powered products.</p>
        </header>

        <div className="work-list-wrap">
          <ProjectDeck projects={projects} />
          <div className="work-list-foot flex items-center justify-between">
            <span>Ready for client projects</span>
            <span>01 — {count} <ArrowUpRight size={14} /></span>
          </div>
        </div>

        <div className="work-bottomline flex items-end justify-between">
          <p>Designed for clarity.<br /><em>Built for results.</em></p>
          <span className="work-scroll-hint">SCROLL TO EXPLORE <ArrowDownRight size={14} /></span>
        </div>
      </div>
    </section>
  )
}