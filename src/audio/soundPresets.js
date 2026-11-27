export const soundPresets = {
  navHover: { kind: 'tone', frequency: 660, toFrequency: 790, duration: 0.14, gain: 0.028, wave: 'sine' },
  buttonHover: { kind: 'tone', frequency: 480, toFrequency: 565, duration: 0.12, gain: 0.025, wave: 'sine' },
  buttonClick: { kind: 'tone', frequency: 610, toFrequency: 430, duration: 0.13, gain: 0.038, wave: 'triangle' },
  magnetic: { kind: 'tone', frequency: 530, toFrequency: 680, duration: 0.15, gain: 0.026, wave: 'sine' },
  magneticRelease: { kind: 'tone', frequency: 620, toFrequency: 470, duration: 0.19, gain: 0.022, wave: 'sine' },
  textHover: { kind: 'tone', frequency: 790, toFrequency: 940, duration: 0.09, gain: 0.016, wave: 'sine' },
  toggleOn: { kind: 'chord', notes: [523.25, 659.25], duration: 0.22, gain: 0.024, wave: 'sine' },
  toggleOff: { kind: 'tone', frequency: 493.88, toFrequency: 392, duration: 0.18, gain: 0.022, wave: 'sine' },
  sectionWhoosh: { kind: 'noise', duration: 0.42, gain: 0.075, cutoff: 1450 },
  projectHover: { kind: 'tone', frequency: 493.88, toFrequency: 587.33, duration: 0.19, gain: 0.017, wave: 'sine' },
  projectOpen: { kind: 'chord', notes: [392, 493.88, 587.33], duration: 0.34, gain: 0.018, wave: 'sine' },
  projectClose: { kind: 'tone', frequency: 440, toFrequency: 329.63, duration: 0.24, gain: 0.015, wave: 'sine' },
}
