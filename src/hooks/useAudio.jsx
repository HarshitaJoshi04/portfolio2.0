import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { audioEngine } from '../audio/audioEngine.js'

const AudioContextValue = createContext(null)
const PREFERENCE_KEY = 'harshita-portfolio-audio-v1'

function readPreference() {
  try {
    const value = JSON.parse(window.sessionStorage.getItem(PREFERENCE_KEY) || 'null')
    return {
      enabled: value?.enabled ?? true,
      volume: Number.isFinite(value?.volume)
        ? Math.max(0, Math.min(1, value.volume))
        : 0.34,
      ambient: Boolean(value?.ambient),
    }
  } catch {
    return { enabled: true, volume: 0.34, ambient: false }
  }
}

function writePreference(preference) {
  try { window.sessionStorage.setItem(PREFERENCE_KEY, JSON.stringify(preference)) } catch {}
}

export function AudioProvider({ children }) {
  const [preference, setPreference] = useState(readPreference)

  useEffect(() => {
    const disposeAudio = () => audioEngine.dispose()
    window.addEventListener('pagehide', disposeAudio)
    return () => {
      window.removeEventListener('pagehide', disposeAudio)
      audioEngine.stopAmbient()
    }
  }, [])

  useEffect(() => {
    audioEngine.setVolume(preference.volume)
    audioEngine.setMuted(!preference.enabled)
  }, [preference.volume, preference.enabled])

  useEffect(() => {
    if (!preference.enabled) return undefined
    let unlocked = false
    const unlockFromGesture = async () => {
      if (unlocked) return
      unlocked = await audioEngine.unlock()
      if (!unlocked) return
      audioEngine.setVolume(preference.volume)
      audioEngine.setMuted(false)
      if (preference.ambient) audioEngine.startAmbient()
    }
    window.addEventListener('pointerdown', unlockFromGesture, true)
    window.addEventListener('keydown', unlockFromGesture, true)
    return () => {
      window.removeEventListener('pointerdown', unlockFromGesture, true)
      window.removeEventListener('keydown', unlockFromGesture, true)
    }
  }, [preference.enabled, preference.ambient, preference.volume])

  const toggleSound = useCallback(async () => {
    if (preference.enabled) {
      audioEngine.play('toggleOff')
      audioEngine.stopAmbient()
      audioEngine.setMuted(true, 0.18)
      const next = { ...preference, enabled: false }
      setPreference(next)
      writePreference(next)
      return
    }

    const unlocked = await audioEngine.unlock()
    if (!unlocked) return
    audioEngine.setVolume(preference.volume)
    audioEngine.setMuted(false, 0.22)
    if (preference.ambient) audioEngine.startAmbient()
    audioEngine.play('toggleOn')
    const next = { ...preference, enabled: true }
    setPreference(next)
    writePreference(next)
  }, [preference])

  const setVolume = useCallback((volume) => {
    const next = { ...preference, volume: Math.max(0, Math.min(1, Number(volume))) }
    audioEngine.setVolume(next.volume)
    setPreference(next)
    writePreference(next)
  }, [preference])

  const setAmbient = useCallback(async (ambient) => {
    const next = { ...preference, ambient: Boolean(ambient) }
    if (ambient && preference.enabled) {
      const unlocked = await audioEngine.unlock()
      if (unlocked) {
        audioEngine.setMuted(false)
        audioEngine.setVolume(preference.volume)
        audioEngine.startAmbient()
      }
    } else {
      audioEngine.stopAmbient()
    }
    setPreference(next)
    writePreference(next)
  }, [preference])

  const value = useMemo(() => ({
    ...preference,
    toggleSound,
    setVolume,
    setAmbient,
  }), [preference, toggleSound, setVolume, setAmbient])

  return <AudioContextValue.Provider value={value}>{children}</AudioContextValue.Provider>
}

export { AudioContextValue }
