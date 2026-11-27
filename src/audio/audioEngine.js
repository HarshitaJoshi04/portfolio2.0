import { soundPresets } from './soundPresets.js'

class AudioEngine {
  constructor() {
    this.context = null
    this.master = null
    this.compressor = null
    this.volume = 0.34
    this.muted = true
    this.ambient = null
    this.ambientStopTimer = null
  }

  get ready() {
    return Boolean(this.context && this.context.state === 'running')
  }

  ensureContext() {
    if (this.context) return this.context
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return null

    this.context = new AudioContextClass()
    this.master = this.context.createGain()
    this.compressor = this.context.createDynamicsCompressor()
    this.compressor.threshold.value = -18
    this.compressor.knee.value = 18
    this.compressor.ratio.value = 3
    this.compressor.attack.value = 0.006
    this.compressor.release.value = 0.18
    this.master.gain.value = 0
    this.master.connect(this.compressor)
    this.compressor.connect(this.context.destination)
    return this.context
  }

  async unlock() {
    const context = this.ensureContext()
    if (!context) return false
    if (context.state !== 'running') await context.resume()
    return context.state === 'running'
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, Number(value) || 0))
    this.applyMasterGain()
  }

  setMuted(muted, fade = 0.13) {
    this.muted = Boolean(muted)
    this.applyMasterGain(fade)
  }

  applyMasterGain(fade = 0.12) {
    if (!this.context || !this.master) return
    const now = this.context.currentTime
    const param = this.master.gain
    param.cancelScheduledValues(now)
    param.setTargetAtTime(this.muted ? 0 : this.volume, now, Math.max(0.012, fade / 3))
  }

  play(name) {
    const preset = soundPresets[name]
    if (!preset || !this.ready || this.muted || this.volume === 0) return false
    if (preset.kind === 'chord') {
      preset.notes.forEach((frequency, index) => this.playTone({ ...preset, frequency, gain: preset.gain * (index === 0 ? 1 : 0.76) }, index * 0.018))
    } else if (preset.kind === 'noise') {
      this.playNoise(preset)
    } else {
      this.playTone(preset)
    }
    return true
  }

  playTone(preset, delay = 0) {
    const context = this.context
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    const start = context.currentTime + delay
    const duration = preset.duration
    oscillator.type = preset.wave || 'sine'
    oscillator.frequency.setValueAtTime(preset.frequency, start)
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, preset.toFrequency || preset.frequency), start + duration)
    envelope.gain.setValueAtTime(0.0001, start)
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0002, preset.gain), start + Math.min(0.016, duration * 0.22))
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    oscillator.connect(envelope)
    envelope.connect(this.master)
    oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect() }
    oscillator.start(start)
    oscillator.stop(start + duration + 0.025)
  }

  playNoise(preset) {
    const context = this.context
    const length = Math.ceil(context.sampleRate * preset.duration)
    const buffer = context.createBuffer(1, length, context.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let i = 0; i < length; i += 1) samples[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 1.7

    const source = context.createBufferSource()
    const filter = context.createBiquadFilter()
    const envelope = context.createGain()
    const now = context.currentTime
    source.buffer = buffer
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(preset.cutoff, now)
    filter.frequency.exponentialRampToValueAtTime(260, now + preset.duration)
    envelope.gain.setValueAtTime(0.0001, now)
    envelope.gain.exponentialRampToValueAtTime(preset.gain, now + 0.07)
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + preset.duration)
    source.connect(filter)
    filter.connect(envelope)
    envelope.connect(this.master)
    source.onended = () => { source.disconnect(); filter.disconnect(); envelope.disconnect() }
    source.start(now)
    source.stop(now + preset.duration + 0.03)
  }

  startAmbient() {
    if (!this.ready || this.muted) return false
    if (this.ambientStopTimer) {
      window.clearTimeout(this.ambientStopTimer)
      this.ambientStopTimer = null
    }
    if (this.ambient) {
      this.ambient.stopping = false
      const now = this.context.currentTime
      this.ambient.gain.gain.cancelScheduledValues(now)
      this.ambient.gain.gain.setTargetAtTime(0.055, now, 0.6)
      return true
    }

    const context = this.context
    const bus = context.createGain()
    const filter = context.createBiquadFilter()
    const frequencies = [130.81, 196, 261.63]
    const oscillators = []
    filter.type = 'lowpass'
    filter.frequency.value = 480
    bus.gain.value = 0.0001
    bus.connect(filter)
    filter.connect(this.master)
    frequencies.forEach((frequency, index) => {
      const oscillator = context.createOscillator()
      const partial = context.createGain()
      oscillator.type = index === 2 ? 'triangle' : 'sine'
      oscillator.frequency.value = frequency
      partial.gain.value = index === 0 ? 0.58 : 0.24
      oscillator.connect(partial)
      partial.connect(bus)
      oscillator.start()
      oscillators.push(oscillator)
    })
    bus.gain.setTargetAtTime(0.055, context.currentTime, 0.8)
    this.ambient = { gain: bus, filter, oscillators, stopping: false }
    return true
  }

  stopAmbient() {
    if (!this.ambient) return
    const ambient = this.ambient
    if (ambient.stopping) return
    const now = this.context.currentTime
    ambient.gain.gain.cancelScheduledValues(now)
    ambient.gain.gain.setTargetAtTime(0.0001, now, 0.24)
    this.ambientStopTimer = window.setTimeout(() => {
      if (this.ambient === ambient && ambient.stopping) {
        ambient.oscillators.forEach((oscillator) => { try { oscillator.stop(); oscillator.disconnect() } catch {} })
        ambient.gain.disconnect()
        ambient.filter.disconnect()
        this.ambient = null
      }
      this.ambientStopTimer = null
    }, 1100)
    ambient.stopping = true
  }

  dispose() {
    if (this.ambientStopTimer) window.clearTimeout(this.ambientStopTimer)
    if (this.ambient) {
      this.ambient.oscillators.forEach((oscillator) => { try { oscillator.stop(); oscillator.disconnect() } catch {} })
      this.ambient.gain.disconnect()
      this.ambient.filter.disconnect()
    }
    this.ambient = null
    if (this.context && this.context.state !== 'closed') this.context.close()
    this.context = null
    this.master = null
    this.compressor = null
  }
}

export const audioEngine = new AudioEngine()
