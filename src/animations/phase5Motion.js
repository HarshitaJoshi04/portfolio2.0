import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initAboutMotion(section) {
  if (!section) return () => {}
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set('.about-reveal, .approach-row', { clearProps: 'all' })
      return
    }

    gsap.fromTo(
      '.about-reveal',
      { y: 28, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.85,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: section, start: 'top 76%', once: true },
      },
    )

    gsap.utils.toArray('.approach-row').forEach((row, index) => {
      gsap.fromTo(
        row,
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          delay: index * 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 88%', once: true },
        },
      )
    })

    gsap.to('.about-backdrop-orbit', {
      yPercent: -16,
      rotation: 12,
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
        window.dispatchEvent(new CustomEvent('portfolio:transition', { detail: { direction: 'forward', section: 'about' } }))
      },
    })
  }, section)

  requestAnimationFrame(() => ScrollTrigger.refresh())
  return () => ctx.revert()
}

export function initContactMotion(section) {
  if (!section) return () => {}
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set('.contact-reveal, .contact-heading-arrow', { clearProps: 'all' })
      return
    }

    gsap.fromTo(
      '.contact-reveal',
      { y: 28, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.85,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: section, start: 'top 78%', once: true },
      },
    )

    gsap.to('.contact-heading-arrow', {
      x: 6,
      y: -6,
      duration: 1.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    gsap.to('.contact-backdrop-orbit', {
      yPercent: -14,
      rotation: -10,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
    })

    let hasEntered = false
    ScrollTrigger.create({
      trigger: section,
      start: 'top 74%',
      once: true,
      onEnter: () => {
        if (hasEntered) return
        hasEntered = true
        window.dispatchEvent(new CustomEvent('portfolio:transition', { detail: { direction: 'forward', section: 'contact' } }))
      },
    })
  }, section)

  requestAnimationFrame(() => ScrollTrigger.refresh())
  return () => ctx.revert()
}
