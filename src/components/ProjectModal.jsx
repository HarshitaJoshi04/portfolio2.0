import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { ArrowUpRight, X } from 'lucide-react'

/**
 * Expected (all optional except title) fields on each project:
 * { id, title, category, year, role, duration, description, image,
 *   tags | stack: string[], link | live, github | repo, accent }
 */
export default function ProjectModal({ project, index, originEl, onClose }) {
  const root = useRef(null)
  const backdrop = useRef(null)
  const panel = useRef(null)
  const closing = useRef(false)

  const tags = project.tags || project.stack || []
  const live = project.link || project.live
  const repo = project.github || project.repo
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const flipFrom = () => {
    const from = originEl.getBoundingClientRect()
    const to = panel.current.getBoundingClientRect()
    return {
      x: from.left - to.left,
      y: from.top - to.top,
      scaleX: from.width / to.width,
      scaleY: from.height / to.height,
    }
  }

  /* ---------- open ---------- */
  useLayoutEffect(() => {
    document.body.style.overflow = 'hidden'
    const el = panel.current
    const dur = reduced ? 0 : 1

    const ctx = gsap.context(() => {
      gsap.set(originEl, { autoAlpha: 0 })
      gsap.set(el, { transformOrigin: '0 0', borderRadius: 18, ...flipFrom() })
      gsap.set('.pm-fade', { opacity: 0 })
      gsap.set('.pm-line > span', { yPercent: 110 })

      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to(backdrop.current, { opacity: 1, duration: dur * 0.5, ease: 'power2.out' }, 0)
        .to(el, { x: 0, y: 0, scaleX: 1, scaleY: 1, borderRadius: 28, duration: dur * 1.05 }, 0)
        .to('.pm-fade', { opacity: 1, duration: dur * 0.5, stagger: 0.07, ease: 'power2.out' }, dur * 0.35)
        .to('.pm-line > span', { yPercent: 0, duration: dur * 0.9, stagger: 0.09 }, dur * 0.3)
        .from('.pm-media img', { scale: 1.18, duration: dur * 1.4 }, dur * 0.2)
        .from('.pm-rise', { y: 28, opacity: 0, duration: dur * 0.8, stagger: 0.06 }, dur * 0.45)
    }, root)

    return () => {
      document.body.style.overflow = ''
      gsap.set(originEl, { autoAlpha: 1 })
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* ---------- close ---------- */
  const close = useCallback(() => {
    if (closing.current) return
    closing.current = true
    const dur = reduced ? 0 : 1

    gsap
      .timeline({
        defaults: { ease: 'power3.inOut' },
        onComplete: () => {
          gsap.set(originEl, { autoAlpha: 1 })
          onClose()
        },
      })
      .to('.pm-fade, .pm-line > span', { opacity: 0, duration: dur * 0.2, overwrite: 'auto' }, 0)
      .to(panel.current, { ...flipFrom(), borderRadius: 18, duration: dur * 0.7 }, 0.05)
      .to(backdrop.current, { opacity: 0, duration: dur * 0.5, ease: 'power2.in' }, 0.2)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, originEl])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  return createPortal(
    <div className="pm-root" ref={root} role="dialog" aria-modal="true" aria-labelledby="pm-title">
      <div className="pm-backdrop" ref={backdrop} onClick={close} />

      <article className="pm-panel" ref={panel} style={{ '--accent': project.accent || '#c9ff4d' }}>
        <button type="button" className="pm-close pm-fade" onClick={close} aria-label="Close project">
          <X size={18} />
        </button>

        <div className="pm-media">
          {project.image ? <img src={project.image} alt={`${project.title} preview`} /> : <div className="pm-media-fallback" />}
          <span className="pm-media-index pm-fade">{String(index + 1).padStart(2, '0')}</span>
        </div>

        <div className="pm-content">
          <p className="pm-meta pm-fade">
            {project.category}
            {project.year ? `, ${project.year}` : ''}
          </p>

          <h3 id="pm-title" className="pm-title">
            {project.title.split(' ').map((word, i) => (
              <span className="pm-line" key={i}>
                <span>{word}</span>
              </span>
            ))}
          </h3>

          <p className="pm-desc pm-rise">{project.description}</p>

          <dl className="pm-facts pm-rise">
            {project.role && (
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            {project.duration && (
              <div>
                <dt>Timeline</dt>
                <dd>{project.duration}</dd>
              </div>
            )}
            {tags.length > 0 && (
              <div>
                <dt>Built with</dt>
                <dd>{tags.join(', ')}</dd>
              </div>
            )}
          </dl>

          <div className="pm-actions pm-rise">
            {live && (
              <a className="pm-btn pm-btn-primary" href={live} target="_blank" rel="noreferrer">
                Visit live site <ArrowUpRight size={16} />
              </a>
            )}
            {repo && (
              <a className="pm-btn" href={repo} target="_blank" rel="noreferrer">
                View code <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </article>
    </div>,
    document.body,
  )
}