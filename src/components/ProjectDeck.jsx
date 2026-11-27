import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { useSound } from '../hooks/useSound.js'

// Sound names already used in your SoundEffects.jsx
const SOUND_SPREAD = 'sectionWhoosh' // deck fans out (whoosh)
const SOUND_CARD = 'projectHover' // hovering a single card (the "point" sound)

export default function ProjectDeck({ projects }) {
  const { play } = useSound()
  const [spread, setSpread] = useState(false) // cards fanned out?
  const [hover, setHover] = useState(null) // index of hovered card
  const [active, setActive] = useState(null) // project shown in modal
  const [visible, setVisible] = useState(false) // drives modal animation
  const startY = useRef(0)
  const cooldown = useRef(0)
  const spreadRef = useRef(false) // guards against playing the sound repeatedly

  const mid = (projects.length - 1) / 2

  const openSpread = (force = false) => {
    if (spreadRef.current) return
    if (!force && Date.now() < cooldown.current) return
    spreadRef.current = true
    setSpread(true)
    play(SOUND_SPREAD)
  }

  const closeSpread = () => {
    spreadRef.current = false
    setSpread(false)
    setHover(null)
  }

  /* 1. Scroll away -> cards go back to the stack */
  useEffect(() => {
    if (!spread || active) return
    startY.current = window.scrollY
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY.current) > 30) {
        cooldown.current = Date.now() + 700 // don't instantly re-open
        closeSpread()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [spread, active])

  /* 2. Modal: lock page scroll + close on Esc */
  useEffect(() => {
    if (!active) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && closeModal()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  const openModal = (project) => {
    setActive(project)
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
  }

  const closeModal = () => {
    setVisible(false)
    setTimeout(() => setActive(null), 500)
  }

  const onCardClick = (project) => (spread ? openModal(project) : openSpread(true)) // 1st tap spreads on touch

  /* card position: stacked vs spread */
  const cardStyle = (i) => {
    const d = i - mid
    const transform = spread
      ? `translate(-50%, -50%) translateX(calc(${d} * min(18vw, 240px))) translateY(${d * d * 14}px) rotate(${d * 4.5}deg)`
      : `translate(-50%, -50%) translate(${d * 7}px, ${d * -5}px) rotate(${d * 2.4}deg)`
    return { transform, zIndex: hover === i ? 50 : i + 1, transitionDelay: `${Math.abs(d) * 40}ms` }
  }

  return (
    <>
      {/* ---------- DECK ---------- */}
      <div
        className="relative mx-auto h-[520px] w-full md:h-[640px]"
        onMouseEnter={() => openSpread()}
        onMouseMove={() => openSpread()}
        onMouseLeave={closeSpread}
      >
        {projects.map((p, i) => (
          <button
            key={p.id ?? p.title}
            type="button"
            style={cardStyle(i)}
            onClick={() => onCardClick(p)}
            onMouseEnter={() => {
              setHover(i)
              if (spreadRef.current) play(SOUND_CARD)
            }}
            onMouseLeave={() => setHover(null)}
            className="absolute left-1/2 top-1/2 aspect-[3/4.2] w-[200px] text-left transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:w-[260px]"
          >
            <div
              className={`flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-[#1b1a16] p-2.5 text-[#f3f1ea] shadow-2xl transition-transform duration-500 ${
                spread && hover === i ? '-translate-y-6 scale-105' : ''
              }`}
            >
              <div
                className="relative flex-1 overflow-hidden rounded-xl"
                style={{ background: `radial-gradient(120% 90% at 20% 0%, ${p.accent || '#c9ff4d'}, #12110e 70%)` }}
              >
                {p.image && <img src={p.image} alt="" draggable="false" className="h-full w-full object-cover" />}
                <span className="absolute bottom-2 left-3 font-serif text-4xl leading-none text-white mix-blend-difference">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="px-1.5 pb-1.5">
                <p className="text-xs text-white/60">{p.category}{p.year && `, ${p.year}`}</p>
                <h3 className="font-serif text-2xl leading-none">{p.title}</h3>
              </div>
            </div>
          </button>
        ))}

        <p className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-sm text-neutral-500">
          {spread ? 'Pick a card to read the case study' : 'Hover or tap to spread the deck'}
        </p>
      </div>

      {/* ---------- MODAL ---------- */}
      {active && (
        <div className="fixed inset-0 z-[1000] grid place-items-center p-3 md:p-10" role="dialog" aria-modal="true">
          <div
            onClick={closeModal}
            className={`absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
          />

          <article
            className={`relative grid max-h-full w-full max-w-5xl overflow-auto rounded-[28px] bg-[#f3f1ea] text-[#14130f] shadow-2xl transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:grid-cols-2 ${
              visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-12 scale-95 opacity-0'
            }`}
          >
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#14130f] text-[#f3f1ea] transition-transform duration-300 hover:rotate-90"
            >
              <X size={18} />
            </button>

            {/* image side */}
            <div
              className="relative min-h-[220px] overflow-hidden md:min-h-[480px]"
              style={{ background: `radial-gradient(110% 80% at 15% 0%, ${active.accent || '#c9ff4d'}, #12110e 70%)` }}
            >
              {active.image && (
                <img
                  src={active.image}
                  alt={active.title}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out ${visible ? 'scale-100' : 'scale-125'}`}
                />
              )}
            </div>

            {/* text side */}
            <div className="flex flex-col gap-5 p-6 md:p-12">
              <p className="text-sm text-neutral-500">{active.category}{active.year && `, ${active.year}`}</p>

              <h3 className="font-serif text-5xl leading-[0.92] tracking-tight md:text-7xl">
                {active.title.split(' ').map((word, i) => (
                  <span key={i} className="block overflow-hidden pb-1">
                    <span
                      className={`block transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${visible ? 'translate-y-0' : 'translate-y-full'}`}
                      style={{ transitionDelay: `${200 + i * 90}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h3>

              <div
                className={`flex flex-col gap-5 transition-all delay-500 duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
              >
                <p className="max-w-[46ch] text-base leading-relaxed text-neutral-700">{active.description}</p>

                <dl className="divide-y divide-black/15 border-y border-black/15 text-sm">
                  {active.role && <Row label="Role" value={active.role} />}
                  {active.duration && <Row label="Timeline" value={active.duration} />}
                  {(active.tags || active.stack)?.length > 0 && (
                    <Row label="Built with" value={(active.tags || active.stack).join(', ')} />
                  )}
                </dl>

                <div className="flex flex-wrap gap-2.5">
                  {(active.link || active.live) && (
                    <a
                      href={active.link || active.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#14130f] px-5 py-3 text-sm font-medium text-[#f3f1ea] transition hover:-translate-y-0.5"
                    >
                      Visit live site <ArrowUpRight size={16} />
                    </a>
                  )}
                  {(active.github || active.repo) && (
                    <a
                      href={active.github || active.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#14130f] px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-[#14130f] hover:text-[#f3f1ea]"
                    >
                      View code <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  )
}

function Row({ label, value }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-3 py-3">
      <dt className="text-neutral-500">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  )
}