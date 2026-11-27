import { forwardRef, useImperativeHandle, useRef } from 'react'
import { useMagneticEffect } from '../hooks/useMagneticEffect.js'

const MagneticButton = forwardRef(function MagneticButton({ as: Component = 'button', className = '', strength = 0.26, children, ...props }, forwardedRef) {
  const localRef = useRef(null)
  useImperativeHandle(forwardedRef, () => localRef.current)
  useMagneticEffect(localRef, strength)
  return <Component ref={localRef} className={`magnetic-button ${className}`} {...(Component === 'button' ? { type: 'button' } : {})} {...props}>{children}</Component>
})

export default MagneticButton
