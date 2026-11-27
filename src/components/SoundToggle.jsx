import { useEffect, useState } from 'react'
import { SlidersHorizontal, Volume2, VolumeX } from 'lucide-react'
import { useSound } from '../hooks/useSound.js'

export default function SoundToggle() {
  const { enabled, toggleSound, volume, setVolume, ambient, setAmbient } = useSound()
  const [panelOpen, setPanelOpen] = useState(false)

  useEffect(() => {
    if (!panelOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setPanelOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [panelOpen])

  return (
    <div className="sound-controls relative flex items-center gap-1">
      <button
        className={`sound-toggle inline-flex min-h-9 items-center gap-2 rounded-full border border-ice/20 bg-night/60 px-3 py-2 text-[9px] font-medium tracking-[.14em] text-white transition-colors hover:border-sky/70 hover:text-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky ${enabled ? 'is-on' : ''}`}
        type="button"
        aria-label={`Turn sound ${enabled ? 'off' : 'on'}`}
        aria-pressed={enabled}
        data-sound-control
        onClick={() => { void toggleSound() }}
      >
        {enabled ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
        <span>Sound</span>
        <span className="sound-state">{enabled ? 'On' : 'Off'}</span>
      </button>

      <button
        className="sound-settings inline-flex size-9 items-center justify-center rounded-full border border-ice/20 text-ice/80 transition-colors hover:border-sky/70 hover:text-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
        type="button"
        aria-label={panelOpen ? 'Close sound settings' : 'Open sound settings'}
        aria-expanded={panelOpen}
        aria-controls="sound-settings-panel"
        data-sound-control
        onClick={() => setPanelOpen((open) => !open)}
      >
        <SlidersHorizontal size={14} aria-hidden="true" />
      </button>

      <div id="sound-settings-panel" className={`sound-panel ${panelOpen ? 'is-open' : ''}`} aria-hidden={!panelOpen}>
        <label className="sound-volume-row" htmlFor="sound-volume">
          <span>Master volume</span>
          <output htmlFor="sound-volume">{Math.round(volume * 100)}%</output>
        </label>
        <input
          id="sound-volume"
          className="sound-volume w-full accent-sky"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          aria-label="Sound volume"
          onChange={(event) => setVolume(event.target.value)}
        />
        <label className={`ambient-option flex items-center justify-between gap-4 ${enabled ? '' : 'is-disabled'}`}>
          <span><strong>Ambient bed</strong><small>Soft synthesized atmosphere</small></span>
          <input type="checkbox" checked={ambient} disabled={!enabled} onChange={(event) => { void setAmbient(event.target.checked) }} />
        </label>
        <p className="sound-note">Audio starts only after you turn sound on.</p>
      </div>
    </div>
  )
}
