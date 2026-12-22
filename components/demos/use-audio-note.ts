'use client'

import { useRef } from 'react'

type Voice = {
  context: AudioContext
  oscillator: OscillatorNode
  gain: GainNode
}

export function useAudioNote() {
  const contextRef = useRef<AudioContext | null>(null)
  const voiceRef = useRef<Voice | null>(null)

  const stop = () => {
    const voice = voiceRef.current
    if (!voice) return
    const now = voice.context.currentTime
    voice.gain.gain.cancelScheduledValues(now)
    voice.gain.gain.setTargetAtTime(0, now, 0.03)
    voice.oscillator.stop(now + 0.15)
    voiceRef.current = null
  }

  const play = (frequency: number) => {
    stop()
    const AudioContextClass =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!contextRef.current) contextRef.current = new AudioContextClass()
    const context = contextRef.current
    if (context.state === 'suspended') void context.resume()

    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'triangle'
    oscillator.frequency.value = frequency
    const now = context.currentTime
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02)
    oscillator.connect(gain).connect(context.destination)
    oscillator.start(now)
    voiceRef.current = { context, oscillator, gain }
  }

  return { play, stop }
}