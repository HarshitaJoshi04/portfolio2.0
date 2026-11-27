import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function CustomCursor() {
  const cursor = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return undefined
    const node = cursor.current
    gsap.set(node, { x: -100, y: -100, xPercent: -50, yPercent: -50, autoAlpha: 1 })
    const moveX = gsap.quickTo(node, 'x', { duration: 0.32, ease: 'power3.out' })
    const moveY = gsap.quickTo(node, 'y', { duration: 0.32, ease: 'power3.out' })
    const move = (event) => { moveX(event.clientX); moveY(event.clientY) }
    const enter = (event) => {
      const target = event.target.closest('a, button, .title-letter')
      if (!target) return
      node.classList.add('cursor-hover')
      node.classList.toggle('cursor-view', Boolean(target.dataset.cursor))
      const label = target.dataset.cursor === 'open' ? 'Open' : target.dataset.cursor === 'close' ? 'Close' : 'View'
      const cursorLabel = node.querySelector('span')
      if (cursorLabel) cursorLabel.textContent = label
    }
    const leave = () => node.classList.remove('cursor-hover', 'cursor-view')
    window.addEventListener('pointermove', move, { passive: true })
    const onPointerOver = (event) => enter(event)
    const onPointerOut = (event) => {
      const leaving = event.target.closest('a, button, .title-letter')
      const entering = event.relatedTarget instanceof Element ? event.relatedTarget.closest('a, button, .title-letter') : null
      if (leaving && (!entering || !leaving.contains(entering))) leave()
    }
    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerout', onPointerOut)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerout', onPointerOut)
      gsap.killTweensOf(node)
    }
  }, [])

  return <div className="custom-cursor" ref={cursor} aria-hidden="true"><i /><span>View</span></div>
}
