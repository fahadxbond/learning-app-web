import type { NotificationType } from '../types'

// Each type gets its own tone: a list of [frequency in Hz, length in seconds] notes.
const TONES: Record<NotificationType, [number, number][]> = {
  success: [[660, 0.1], [880, 0.15]],   // rising two-note "ding-ding"
  error: [[220, 0.25]],                 // low buzz
  warning: [[440, 0.12], [440, 0.12]],  // double beep
  info: [[600, 0.12]],                  // single short beep
}

let audioContext: AudioContext | null = null

// Makes the beep in code with the Web Audio API, so no sound file is needed.
export function playBeep(type: NotificationType = 'info') {
  try {
    audioContext ??= new AudioContext()
    const ctx = audioContext
    let start = ctx.currentTime

    for (const [frequency, length] of TONES[type]) {
      const oscillator = ctx.createOscillator()
      const gain = ctx.createGain()

      oscillator.type = type === 'error' ? 'square' : 'sine'
      oscillator.frequency.value = frequency
      // quick fade-out so the note doesn't end with a click
      gain.gain.setValueAtTime(0.2, start)
      gain.gain.exponentialRampToValueAtTime(0.001, start + length)

      oscillator.connect(gain).connect(ctx.destination)
      oscillator.start(start)
      oscillator.stop(start + length)
      start += length
    }
  } catch {
    // If the browser can't play audio, the notification still shows without sound.
  }
}
