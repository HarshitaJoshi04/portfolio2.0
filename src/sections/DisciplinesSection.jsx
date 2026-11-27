import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TypographyWheel from '../components/TypographyWheel.jsx'
import { disciplines } from '../data/disciplines.js'
import { useSound } from '../hooks/useSound.js'

gsap.registerPlugin(ScrollTrigger)

export default function DisciplinesSection() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const { play } = useSound()

  const handleIndexChange = useCallback(
    (nextIndex) => {
      setActiveIndex((prev) => {
        if (prev !== nextIndex) play('textHover')
        return nextIndex
      })
    },
    [play],
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.fromTo(
          '.disciplines-chrome, .wheel-viewport',
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: section, start: 'top 76%', once: true },
          },
        )
      }

      let hasEntered = false
      ScrollTrigger.create({
        trigger: section,
        start: 'top 72%',
        once: true,
        onEnter: () => {
          if (hasEntered) return
          hasEntered = true
          window.dispatchEvent(new CustomEvent('portfolio:transition', { detail: { direction: 'forward', section: 'disciplines' } }))
        },
      })
    }, section)

    requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => ctx.revert()
  }, [])

  const currentNumber = String(activeIndex + 1).padStart(2, '0')
  const totalNumber = String(disciplines.length).padStart(2, '0')

  return (
    <section
      id="services"
      ref={sectionRef}
      className="disciplines-section relative isolate overflow-hidden"
      aria-label="Services and skills"
    >
      <div className="disciplines-grain" aria-hidden="true" />
      <div className="disciplines-glow" aria-hidden="true" />

      <div className="disciplines-shell">
        <div className="disciplines-chrome disciplines-top">
          <span className="disciplines-kicker">DISCIPLINES</span>
          <span className="disciplines-total">{totalNumber}</span>
        </div>

        <div className="disciplines-stage">
          <p className="disciplines-chrome disciplines-hint" aria-hidden="true">
            <span className="disciplines-hint-line" />
            SPIN THE WHEEL
          </p>

          <TypographyWheel
            items={disciplines}
            activeIndex={activeIndex}
            onChange={handleIndexChange}
          />
        </div>

        <div className="disciplines-chrome disciplines-bottom">
          <span className="disciplines-name">SERVICES &amp; SKILLS</span>
          <span className="disciplines-counter" aria-live="polite">
            {currentNumber} / {totalNumber}
          </span>
        </div>
      </div>
    </section>
  )
}
