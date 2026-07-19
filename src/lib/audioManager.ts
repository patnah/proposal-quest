import { Howl, Howler } from 'howler'

/**
 * All audio files are expected in /public/audio/. See public/audio/README.md
 * for the exact CC0/royalty-free files to place there — until then, Howler
 * fails silently (onloaderror just warns) so the game remains fully playable
 * without audio.
 */
const AUDIO_BASE = '/audio'

function silentWarn(name: string) {
  return () => console.warn(`[Dragonstone] Audio file missing or failed to load: ${name}. See public/audio/README.md.`)
}

const bgMusic = new Howl({
  src: [`${AUDIO_BASE}/bg-music.mp3`],
  loop: true,
  volume: 0.32,
  onloaderror: silentWarn('bg-music.mp3'),
})

const roar = new Howl({
  src: [`${AUDIO_BASE}/dragon-roar.mp3`],
  volume: 0.22,
  onloaderror: silentWarn('dragon-roar.mp3'),
})

const correctSfx = new Howl({
  src: [`${AUDIO_BASE}/correct.mp3`],
  volume: 0.6,
  onloaderror: silentWarn('correct.mp3'),
})

const incorrectSfx = new Howl({
  src: [`${AUDIO_BASE}/incorrect.mp3`],
  volume: 0.6,
  onloaderror: silentWarn('incorrect.mp3'),
})

const transitionSfx = new Howl({
  src: [`${AUDIO_BASE}/transition.mp3`],
  volume: 0.5,
  onloaderror: silentWarn('transition.mp3'),
})

let ambientStarted = false
let roarTimeoutId: number | null = null

function scheduleNextRoar() {
  const delayMs = 60_000 + Math.random() * 30_000 // every 60-90s, randomized
  roarTimeoutId = window.setTimeout(() => {
    roar.play()
    scheduleNextRoar()
  }, delayMs)
}

/** Call this once, from a user gesture (e.g. the "Begin Your Quest" click), to satisfy browser autoplay policies. */
export function startAmbientAudio() {
  if (ambientStarted) return
  ambientStarted = true
  bgMusic.play()
  scheduleNextRoar()
}

export function stopAmbientAudio() {
  ambientStarted = false
  bgMusic.stop()
  if (roarTimeoutId !== null) {
    window.clearTimeout(roarTimeoutId)
    roarTimeoutId = null
  }
}

export function playCorrectSfx() {
  correctSfx.play()
}

export function playIncorrectSfx() {
  incorrectSfx.play()
}

export function playTransitionSfx() {
  transitionSfx.play()
}

export function applyMuted(muted: boolean) {
  Howler.mute(muted)
}
