import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initWorkMotion(section) {
  if (!section) return () => {}
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const context = gsap.context(() => {
    const headingLetters = gsap.utils.toArray('.work-heading-letter')
    const projectCards = gsap.utils.toArray('.project-card')
    if (reducedMotion) {
      gsap.set([headingLetters, projectCards, '.work-index', '.work-intro-copy'], { clearProps: 'all' })
      return
    }

    gsap.from(headingLetters, {
      yPercent: 115,
      rotate: 4,
      stagger: 0.045,
      duration: 0.85,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.work-heading', start: 'top 84%', once: true },
    })

    projectCards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 32, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          delay: (index % 2) * 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        },
      )
    })

    gsap.to('.work-backdrop-orbit', {
      yPercent: -18,
      rotation: 14,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
    })
    gsap.to('.work-intro-copy', {
      y: -72,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
    })

    let hasEntered = false
    ScrollTrigger.create({
      trigger: section,
      start: 'top 72%',
      once: true,
      onEnter: () => {
        if (hasEntered) return
        hasEntered = true
        window.dispatchEvent(new CustomEvent('portfolio:transition', { detail: { direction: 'forward', section: 'work' } }))
      },
    })
  }, section)

  requestAnimationFrame(() => ScrollTrigger.refresh())
  return () => context.revert()
}
