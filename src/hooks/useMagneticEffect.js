import { useEffect } from 'react'
import { gsap } from 'gsap'
import { useSound } from './useSound.js'

export function useMagneticEffect(ref, strength = 0.24) {
  const { play } = useSound()

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const xTo = gsap.quickTo(element, 'x', { duration: 0.4, ease: 'power3.out' })
    const yTo = gsap.quickTo(element, 'y', { duration: 0.4, ease: 'power3.out' })
    const move = (event) => {
      const bounds = element.getBoundingClientRect()
      xTo((event.clientX - bounds.left - bounds.width / 2) * strength)
      yTo((event.clientY - bounds.top - bounds.height / 2) * strength)
    }
    const enter = () => play('magnetic')
    const leave = () => {
      gsap.to(element, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1,.4)', overwrite: true })
      play('magneticRelease')
    }
    const focus = () => play('magnetic')
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerenter', enter)
    element.addEventListener('pointerleave', leave)
    element.addEventListener('focus', focus)
    return () => {
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerenter', enter)
      element.removeEventListener('pointerleave', leave)
      element.removeEventListener('focus', focus)
      gsap.killTweensOf(element)
    }
  }, [ref, strength, play])
}
