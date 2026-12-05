import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { useSound } from '../hooks/useSound.js'
import { hasProjectValue } from '../data/projects.js'

// Sound names already used in your SoundEffects.jsx
const SOUND_SPREAD = 'sectionWhoosh' // deck fans out (whoosh)

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), Math.max(min, max))
}

function getSpreadStep() {
  if (typeof window === 'undefined') return 56
  const width = window.innerWidth
  if (width < 640) return Math.min(width * 0.11, 56)
  if (width < 1024) return Math.min(width * 0.14, 110)
  return Math.min(width * 0.18, 240)
}

function getProjectMedia(project = {}) {
  const media = project.media || {}
  return {
    image: hasProjectValue(media.image) ? media.image : '',
    video: hasProjectValue(media.video) ? media.video : '',
    poster: hasProjectValue(media.poster) ? media.poster : '',
  }
}

function isSafeHttpUrl(value) {
  if (!hasProjectValue(value)) return false
  try {
    return ['http:', 'https:'].includes(new URL(value, window.location.href).protocol)
  } catch {
    return false
  }
}

function canUsePreview() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

function ProjectFallback({ number, label, fill = false })  {
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden ${fill ? 'h-full' : 'aspect-[4/5]'}`}
      style={{
        background:
          'radial-gradient(circle at 30% 20%, rgba(114, 188, 235, 0.26), transparent 62%), linear-gradient(160deg, #0b1a30, #050b16)',
      }}
    >

      <span
        className="absolute inset-0 opacity-[0.14]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(220, 234, 243, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(220, 234, 243, 0.2) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      />
      <span className="relative flex flex-col items-center gap-1.5 text-center text-[#f2f7fb]">
        <span className="font-serif text-4xl leading-none">{number}</span>
        <span className="text-[8px] uppercase tracking-[0.24em] text-white/55">Media in progress</span>
      </span>
      <span className="sr-only">{label}</span>
    </div>
  )
}

function ProjectVisual({ project, number = '01', label = 'Project preview', preferVideo = false, fill = false }) {
  const { image, video, poster } = getProjectMedia(project)
  const [videoFailed, setVideoFailed] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    setVideoFailed(false)
    setImageFailed(false)
  }, [image, video])

  // Video only when asked for (modal), or when there is no image at all
  const showVideo = Boolean(video) && !videoFailed && (preferVideo || !image)
  const showImage = Boolean(image) && !imageFailed && !showVideo

  const mediaClass = fill
    ? 'block h-full w-full object-cover object-top'
    : 'block h-auto w-full'

  return (
    <div className={fill ? 'h-full w-full' : 'w-full'}>
      {showVideo && (
        <video
          className={mediaClass}
          src={video}
          poster={poster || image || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setVideoFailed(true)}
          aria-label={label}
        />
      )}
      {!showVideo && showImage && (
        <img
          className={mediaClass}
          src={image}
          alt={label}
          loading="lazy"
          draggable="false"
          onError={() => setImageFailed(true)}
        />
      )}
      {!showVideo && !showImage && <ProjectFallback number={number} label={label} fill={fill} />}
    </div>
  )
}
export default function ProjectDeck({ projects }) {
  const { play } = useSound()
  const [spread, setSpread] = useState(false)
  const [hover, setHover] = useState(null)
  const [active, setActive] = useState(null)
  const [visible, setVisible] = useState(false)
  const [previewProject, setPreviewProject] = useState(null)
  const [previewVisible, setPreviewVisible] = useState(false)
  const [spreadStep, setSpreadStep] = useState(getSpreadStep)
  const startY = useRef(0)
  const cooldown = useRef(0)
  const spreadRef = useRef(false)
  const previewRef = useRef(null)
  const previewTarget = useRef({ x: 0, y: 0 })
  const previewCurrent = useRef({ x: 0, y: 0 })

  const mid = (projects.length - 1) / 2
  const activeIndex = active ? projects.indexOf(active) : -1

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
    setPreviewVisible(false)
  }

  const updatePreviewTarget = (event, immediate = false) => {
    if (!canUsePreview()) return
    const rect = previewRef.current?.getBoundingClientRect()
    const width = rect?.width || clamp(window.innerWidth * 0.26, 168, 260)
    const height = rect?.height || width * 0.75 + 34
    const position = {
      x: clamp(event.clientX + 26, 12, window.innerWidth - width - 12),
      y: clamp(event.clientY - height * 0.5, 12, window.innerHeight - height - 12),
    }
    previewTarget.current = position
    if (immediate) previewCurrent.current = { ...position }
  }

  const handleDeckPointerEnter = (event) => {
    if (event.pointerType !== 'touch') openSpread()
  }

  const handleDeckPointerMove = (event) => {
    if (event.pointerType !== 'touch') openSpread()
    updatePreviewTarget(event)
  }

  const handleDeckPointerLeave = (event) => {
    if (event.pointerType === 'touch') return
    closeSpread()
  }

  useEffect(() => {
    if (!previewVisible || !previewProject) return
    const element = previewRef.current
    if (!element) return
    let frame = 0

    const render = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const ease = reduced ? 1 : 0.16
      previewCurrent.current.x += (previewTarget.current.x - previewCurrent.current.x) * ease
      previewCurrent.current.y += (previewTarget.current.y - previewCurrent.current.y) * ease
      element.style.transform = `translate3d(${previewCurrent.current.x}px, ${previewCurrent.current.y}px, 0)`
      frame = requestAnimationFrame(render)
    }

    element.style.transform = `translate3d(${previewCurrent.current.x}px, ${previewCurrent.current.y}px, 0)`
    frame = requestAnimationFrame(render)
    return () => cancelAnimationFrame(frame)
  }, [previewVisible, previewProject])

  useEffect(() => {
    const onResize = () => setSpreadStep(getSpreadStep())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  /* 1. Scroll away -> cards go back to the stack */
  useEffect(() => {
    if (!spread || active) return
    startY.current = window.scrollY
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY.current) > 30) {
        cooldown.current = Date.now() + 700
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
    setPreviewVisible(false)
    setActive(project)
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
  }

  const closeModal = () => {
    setVisible(false)
    setTimeout(() => setActive(null), 500)
  }

  const onCardClick = (project) => (spread ? openModal(project) : openSpread(true))

  /* card position: stacked vs spread */
  const cardStyle = (i) => {
    const d = i - mid
    const transform = spread
      ? `translate(-50%, -50%) translateX(${d * spreadStep}px) translateY(${d * d * 14}px) rotate(${d * 4.5}deg)`
      : `translate(-50%, -50%) translate(${d * 7}px, ${d * -5}px) rotate(${d * 2.4}deg)`
    return { transform, zIndex: hover === i ? 50 : i + 1, transitionDelay: `${Math.abs(d) * 40}ms` }
  }

  return (
    <>
      {/* ---------- DECK ---------- */}
      <div
        className="project-deck relative mx-auto w-full"
        onPointerEnter={handleDeckPointerEnter}
        onPointerMove={handleDeckPointerMove}
        onPointerLeave={handleDeckPointerLeave}
      >
        {projects.map((p, i) => {
          const technologies = Array.isArray(p.technologies) ? p.technologies.filter(hasProjectValue) : []
          return (
            <button
              key={p.id ?? p.name}
              type="button"
              data-project-card
              style={cardStyle(i)}
              onClick={() => onCardClick(p)}
              onPointerEnter={(event) => {
                setHover(i)
                if (!canUsePreview()) return
                setPreviewProject(p)
                setPreviewVisible(true)
                updatePreviewTarget(event, true)
              }}
              onPointerLeave={() => {
                setHover(null)
                setPreviewVisible(false)
              }}
              className="project-deck-card absolute left-1/2 top-1/2 text-left transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
            >
              <div
                className={`flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-[#1b1a16] p-2.5 text-[#f3f1ea] shadow-2xl transition-transform duration-500 ${spread && hover === i ? '-translate-y-6 scale-105' : ''
                  }`}
              >
                <div
                  className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xl"
                  style={{ background: `radial-gradient(120% 90% at 20% 0%, ${p.accent || '#c9ff4d'}, #12110e 70%)` }}
                >
                  <ProjectVisual project={p} number={String(i + 1).padStart(2, '0')} label={`${p.name} preview`} fill />

                  <span className="absolute bottom-1.5 left-2.5 z-10 font-serif text-2xl leading-none text-white mix-blend-difference sm:bottom-2 sm:left-3 sm:text-4xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="px-1.5 pb-1.5">
                  <p className="text-[10px] text-white/60 sm:text-xs">{p.category}{hasProjectValue(p.year) && `, ${p.year}`}</p>
                  <h3 className="font-serif text-lg leading-none sm:text-2xl">{p.name}</h3>
                  {technologies.length > 0 && (
                    <p className="mt-1 truncate text-[9px] text-white/45 sm:text-[10px]">{technologies.join(' · ')}</p>
                  )}
                </div>
              </div>
            </button>
          )
        })}

        <p className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-[11px] text-neutral-500 sm:text-sm">
          {spread ? 'Pick a card to read the case study' : 'Hover or tap to spread the deck'}
        </p>
      </div>

      {/* ---------- CURSOR PREVIEW ---------- */}
      {previewProject && (
        <div
          ref={previewRef}
          className="project-preview"
          style={{
            opacity: previewVisible ? 1 : 0,
            visibility: previewVisible ? 'visible' : 'hidden',
            zIndex: 60,
            transform: `translate3d(${previewCurrent.current.x}px, ${previewCurrent.current.y}px, 0)`,
          }}
          aria-hidden="true"
        >
          <div className="project-preview-media">
            <ProjectVisual
              project={previewProject}
              number={String(projects.indexOf(previewProject) + 1).padStart(2, '0')}
              label={`${previewProject.name} preview`}
            />
          </div>
          <div className="project-preview-caption">
            <span>{previewProject.name}</span>
            <span>{previewProject.category}</span>
          </div>
        </div>
      )}

      {/* ---------- MODAL ---------- */}
      {active && (
        <div className="project-modal-overlay fixed inset-0 z-[1000] grid place-items-center p-3 md:p-10" role="dialog" aria-modal="true" data-lenis-prevent>
          <div
            onClick={closeModal}
            className={`project-modal-backdrop absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
          />

          <article
            className={`project-modal-panel relative grid overflow-auto rounded-[28px] bg-[#f3f1ea] text-[#14130f] shadow-2xl transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] lg:grid-cols-2 ${visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-12 scale-95 opacity-0'
              }`}
          >
            <button
              onClick={closeModal}
              aria-label="Close"
              className="project-modal-close absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#14130f] text-[#f3f1ea] transition-transform duration-300 hover:rotate-90"
            >
              <X size={18} />
            </button>

            <div
              className="project-modal-media relative w-full overflow-hidden"
              style={{ background: `radial-gradient(110% 80% at 15% 0%, ${active.accent || '#c9ff4d'}, #12110e 70%)` }}
            >
              <ProjectVisual
                project={active}
                number={String(activeIndex + 1).padStart(2, '0')}
                label={`${active.name} preview`}
                preferVideo
              />
            </div>

            <div className="project-modal-content flex flex-col gap-5 p-6 md:p-12">
              <p className="text-sm text-neutral-500">{active.category}{hasProjectValue(active.year) && `, ${active.year}`}</p>

              <h3 className="font-serif text-5xl leading-[0.92] tracking-tight md:text-7xl">
                {active.name.split(' ').map((word, i) => (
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
                  {technologiesForModal(active).length > 0 && (
                    <Row label="Built with" value={technologiesForModal(active).join(', ')} />
                  )}
                </dl>

                <div className="flex flex-wrap gap-2.5">
                  {isSafeHttpUrl(active.liveUrl) && (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="pm-action pm-action-primary inline-flex items-center gap-1.5 rounded-full bg-[#14130f] px-5 py-3 text-sm font-medium text-[#f3f1ea] transition hover:-translate-y-0.5"
                    >
                      Visit live site <ArrowUpRight size={16} />
                    </a>
                  )}
                  {isSafeHttpUrl(active.githubUrl) && (
                    <a
                      href={active.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="pm-action pm-action-outline inline-flex items-center gap-1.5 rounded-full border border-[#14130f] px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-[#14130f] hover:text-[#f3f1ea]"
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

function technologiesForModal(project) {
  return Array.isArray(project.technologies) ? project.technologies.filter(hasProjectValue) : []
}

function Row({ label, value }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-3 py-3">
      <dt className="text-neutral-500">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  )
}
