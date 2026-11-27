import { useCallback, useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

function getShortestDelta(index, position, total) {
  const half = total / 2
  let delta = (((index - position) % total) + total) % total
  if (delta > half) delta -= total
  return delta
}

export default function TypographyWheel({ items, activeIndex, onChange }) {
  const viewportRef = useRef(null)
  const itemRefs = useRef([])
  const targetIndexRef = useRef(activeIndex)
  const currentPosRef = useRef(activeIndex)
  const lastWheelTimeRef = useRef(0)
  const dragRef = useRef({ active: false, startY: 0, lastStepY: 0, moved: false })

  const stepBy = useCallback(
    (delta) => {
      if (!delta || !items.length) return
      targetIndexRef.current += delta
      const total = items.length
      const nextDisplay = ((targetIndexRef.current % total) + total) % total
      onChange(nextDisplay)
    },
    [items.length, onChange],
  )

  const focusItem = useCallback(
    (index) => {
      if (dragRef.current.moved) return
      const total = items.length
      const currentDisplay = ((targetIndexRef.current % total) + total) % total
      const delta = getShortestDelta(index, currentDisplay, total)
      if (delta !== 0) stepBy(delta)
    },
    [items.length, stepBy],
  )

  // Continuous 60fps 3D cylindrical wheel transform loop
  useEffect(() => {
    let rafId = 0
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderFrame = () => {
      const target = targetIndexRef.current
      if (reducedMotion) {
        currentPosRef.current = target
      } else {
        const diff = target - currentPosRef.current
        currentPosRef.current = Math.abs(diff) < 0.001 ? target : currentPosRef.current + diff * 0.14
      }

      const pos = currentPosRef.current
      const total = items.length
      const step = window.innerWidth <= 760 ? 52 : window.innerWidth <= 1024 ? 64 : 74

      itemRefs.current.forEach((node, index) => {
        if (!node) return
        const delta = getShortestDelta(index, pos, total)
        const absDelta = Math.abs(delta)

        if (absDelta > 4.35) {
          node.style.opacity = '0'
          node.style.visibility = 'hidden'
          node.style.pointerEvents = 'none'
          return
        }

        const y = delta * step
        const z = -absDelta * absDelta * 12
        const rotateX = -delta * 9.5
        const scale = Math.max(0.72, 1 - absDelta * 0.068)
        const opacity = Math.max(0, 1 - Math.pow(absDelta / 4.2, 1.32))
        const blur = absDelta > 1.25 ? Math.min(3.4, (absDelta - 1.25) * 1.15) : 0

        node.style.visibility = 'visible'
        node.style.pointerEvents = absDelta < 3.5 ? 'auto' : 'none'
        node.style.opacity = opacity.toFixed(3)
        node.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none'
        node.style.transform = `translate3d(0, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(4)})`
      })

      rafId = window.requestAnimationFrame(renderFrame)
    }

    rafId = window.requestAnimationFrame(renderFrame)
    return () => window.cancelAnimationFrame(rafId)
  }, [items.length])

  // Non-passive wheel listener on the wheel viewport so one gesture = one step
  useEffect(() => {
    const node = viewportRef.current
    if (!node) return undefined

    const onWheel = (event) => {
      if (Math.abs(event.deltaY) < 4) return
      event.preventDefault()
      event.stopPropagation()

      const now = performance.now()
      if (now - lastWheelTimeRef.current < 135) return
      lastWheelTimeRef.current = now
      stepBy(event.deltaY > 0 ? 1 : -1)
    }

    node.addEventListener('wheel', onWheel, { passive: false })
    return () => node.removeEventListener('wheel', onWheel)
  }, [stepBy])

  const handlePointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    dragRef.current = { active: true, startY: event.clientY, lastStepY: event.clientY, moved: false }
    viewportRef.current?.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return
    const totalMoved = Math.abs(event.clientY - dragRef.current.startY)
    if (totalMoved > 6) dragRef.current.moved = true

    const diff = dragRef.current.lastStepY - event.clientY
    const threshold = window.innerWidth <= 760 ? 34 : 44
    if (Math.abs(diff) >= threshold) {
      const direction = diff > 0 ? 1 : -1
      stepBy(direction)
      dragRef.current.lastStepY = event.clientY
    }
  }

  const handlePointerUp = (event) => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    viewportRef.current?.releasePointerCapture?.(event.pointerId)
    window.setTimeout(() => {
      dragRef.current.moved = false
    }, 40)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      stepBy(1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      stepBy(-1)
    }
  }

  return (
    <div
      ref={viewportRef}
      className="wheel-viewport"
      role="listbox"
      tabIndex={0}
      aria-label="Services and skills wheel"
      aria-activedescendant={items[activeIndex]?.id}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
    >
      <div className="wheel-track">
        {items.map((item, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={item.id}
              id={item.id}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              type="button"
              role="option"
              aria-selected={isActive}
              className={`wheel-item ${isActive ? 'is-active' : ''}`}
              onClick={() => focusItem(index)}
            >
              <span className="wheel-item-label">{item.label}</span>
              <span className="wheel-item-arrow" aria-hidden="true">
                <ArrowRight size={24} strokeWidth={1.7} />
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
