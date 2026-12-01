"use client"

/**
 * Minimal, opt-in Web Audio API synthesizer.
 * Off by default. AudioContext is created only on explicit user interaction.
 */

class SoundEngine {
  private ctx: AudioContext | null = null
  private enabled = false
  private ambientGain: GainNode | null = null
  private ambientOscA: OscillatorNode | null = null
  private ambientOscB: OscillatorNode | null = null
  private listeners = new Set<(enabled: boolean) => void>()

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null
    if (!this.ctx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext
      if (!Ctx) return null
      this.ctx = new Ctx()
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => undefined)
    }
    return this.ctx
  }

  isEnabled(): boolean {
    return this.enabled
  }

  subscribe(fn: (enabled: boolean) => void): () => void {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.enabled))
  }

  toggle(): boolean {
    if (this.enabled) {
      this.disable()
    } else {
      this.enable()
    }
    return this.enabled
  }

  enable() {
    const ctx = this.ensureContext()
    if (!ctx) return
    this.enabled = true
    this.startAmbient(ctx)
    this.playChime()
    this.notify()
  }

  disable() {
    this.enabled = false
    this.stopAmbient()
    this.notify()
  }

  private startAmbient(ctx: AudioContext) {
    if (this.ambientGain) return
    try {
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.0001, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.012, ctx.currentTime + 1.2)

      const filter = ctx.createBiquadFilter()
      filter.type = "lowpass"
      filter.frequency.setValueAtTime(240, ctx.currentTime)

      const oscA = ctx.createOscillator()
      oscA.type = "sine"
      oscA.frequency.setValueAtTime(110, ctx.currentTime)

      const oscB = ctx.createOscillator()
      oscB.type = "triangle"
      oscB.frequency.setValueAtTime(164.81, ctx.currentTime)

      oscA.connect(filter)
      oscB.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)

      oscA.start()
      oscB.start()

      this.ambientGain = gain
      this.ambientOscA = oscA
      this.ambientOscB = oscB
    } catch {
      // Ignore Web Audio errors on restricted devices
    }
  }

  private stopAmbient() {
    if (!this.ctx || !this.ambientGain) return
    try {
      const now = this.ctx.currentTime
      this.ambientGain.gain.cancelScheduledValues(now)
      this.ambientGain.gain.setValueAtTime(Math.max(this.ambientGain.gain.value, 0.0001), now)
      this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25)
      const oscA = this.ambientOscA
      const oscB = this.ambientOscB
      window.setTimeout(() => {
        try {
          oscA?.stop()
          oscB?.stop()
          oscA?.disconnect()
          oscB?.disconnect()
        } catch {
          // ignore
        }
      }, 280)
    } catch {
      // ignore
    }
    this.ambientGain = null
    this.ambientOscA = null
    this.ambientOscB = null
  }

  playTick(pitch = 520) {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return
    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = "sine"
      osc.frequency.setValueAtTime(pitch, now)
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.68, now + 0.045)
      gain.gain.setValueAtTime(0.03, now)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.055)
    } catch {
      // ignore
    }
  }

  playChime() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return
    try {
      const now = ctx.currentTime
      ;[329.63, 440].forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = "triangle"
        osc.frequency.setValueAtTime(freq, now + idx * 0.06)
        gain.gain.setValueAtTime(0.025, now + idx * 0.06)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.24)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now + idx * 0.06)
        osc.stop(now + idx * 0.06 + 0.26)
      })
    } catch {
      // ignore
    }
  }
}

export const soundEngine = new SoundEngine()
