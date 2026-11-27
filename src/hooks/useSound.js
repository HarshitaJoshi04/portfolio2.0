import { useCallback, useContext } from 'react'
import { audioEngine } from '../audio/audioEngine.js'
import { AudioContextValue } from './useAudio.jsx'

export function useSound() {
  const audio = useContext(AudioContextValue)
  if (!audio) throw new Error('useSound must be used within AudioProvider')
  const play = useCallback((preset) => {
    if (!audio.enabled) return false
    return audioEngine.play(preset)
  }, [audio.enabled])
  return { ...audio, play }
}

