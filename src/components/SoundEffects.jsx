import { useEffect } from 'react'
import { useSound } from '../hooks/useSound.js'

function closestInteractive(target) {
  if (!(target instanceof Element)) return null
  return target.closest('.nav-link, .title-letter, .project-deck-card, .social-link-item, .approach-row')
}

export default function SoundEffects() {
  const { play } = useSound()

  useEffect(() => {
    const onPointerOver = (event) => {
      const target = closestInteractive(event.target)
      if (!target || (event.relatedTarget instanceof Node && target.contains(event.relatedTarget))) return
      play(
        target.classList.contains('nav-link') || target.classList.contains('social-link-item')
          ? 'navHover'
          : target.classList.contains('project-deck-card')
            ? 'projectHover'
            : 'textHover',
      )
    }
    const onFocus = (event) => {
      const target = closestInteractive(event.target)
      if (target?.classList.contains('nav-link') || target?.classList.contains('social-link-item')) play('navHover')
      else if (target?.classList.contains('project-deck-card')) play('projectHover')
    }
    const onClick = (event) => {
      if (!(event.target instanceof Element)) return
      const target = event.target.closest('[data-sound-click], .menu-toggle')
      if (!target || target.hasAttribute('data-sound-control')) return
      play('buttonClick')
    }
    const onTransition = () => play('sectionWhoosh')

    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('focusin', onFocus)
    document.addEventListener('click', onClick)
    window.addEventListener('portfolio:transition', onTransition)
    return () => {
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('focusin', onFocus)
      document.removeEventListener('click', onClick)
      window.removeEventListener('portfolio:transition', onTransition)
    }
  }, [play])

  return null
}
