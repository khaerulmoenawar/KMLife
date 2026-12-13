import { Atmosphere } from '@/types/story';

/**
 * Zero-dependency Web Audio API procedural sound & generative ambient engine.
 * Safe lazy initialization on first user gesture; silent when muted or unsupported.
 */

interface AmbientChord {
  freqs: number[];
  filterHz: number;
  gain: number;
}

const AMBIENT_MOODS: Record<Atmosphere, AmbientChord> = {
  obsidian: { freqs: [110.0, 164.81, 220.0], filterHz: 420, gain: 0.032 }, // A2-E3-A3
  amber: { freqs: [130.81, 196.0, 246.94], filterHz: 560, gain: 0.036 }, // Cmaj7 warm
  crimson: { freqs: [98.0, 146.83, 155.56], filterHz: 340, gain: 0.038 }, // G2-D3-Eb3 tense
  indigo: { freqs: [123.47, 185.0, 220.0], filterHz: 480, gain: 0.034 }, // Bm7 contemplative
  sage: { freqs: [146.83, 220.0, 277.18], filterHz: 520, gain: 0.032 }, // Dmaj calm
};

class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;
  private noiseBuffer: AudioBuffer | null = null;

  // Ambient generative pad nodes
  private ambientOscs: OscillatorNode[] = [];
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientGain: GainNode | null = null;
  private currentMood: Atmosphere = 'obsidian';
  private ambientStarted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.72;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.buildPinkNoiseBuffer(this.ctx);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private buildPinkNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.06;
    }
    return buffer;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(mute ? 0.0001 : 0.72, now, 0.08);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public startAmbient(mood: Atmosphere = 'obsidian'): void {
    this.currentMood = mood;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (!this.ambientStarted) {
      this.ambientStarted = true;
      const spec = AMBIENT_MOODS[mood];

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = spec.filterHz;
      filter.Q.value = 0.8;

      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      padGain.gain.linearRampToValueAtTime(spec.gain, ctx.currentTime + 1.8);

      // Slow breathing LFO on filter cutoff
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.11;
      lfoGain.gain.value = 95;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      filter.connect(padGain);
      padGain.connect(this.masterGain);

      this.ambientFilter = filter;
      this.ambientGain = padGain;
      this.ambientOscs = spec.freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = (idx - 1) * 4.5;
        osc.connect(filter);
        osc.start();
        return osc;
      });
    } else {
      this.setAmbientMood(mood);
    }
  }

  public setAmbientMood(mood: Atmosphere): void {
    this.currentMood = mood;
    if (!this.ctx || !this.ambientStarted || !this.ambientFilter || !this.ambientGain) {
      return;
    }
    const spec = AMBIENT_MOODS[mood];
    const now = this.ctx.currentTime;
    this.ambientFilter.frequency.setTargetAtTime(spec.filterHz, now, 1.2);
    this.ambientGain.gain.setTargetAtTime(spec.gain, now, 1.0);
    this.ambientOscs.forEach((osc, idx) => {
      const target = spec.freqs[idx] ?? spec.freqs[0];
      osc.frequency.setTargetAtTime(target, now, 1.4);
    });
  }

  /** Soft archival paper / card slide foley */
  public playCardSlide(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.exponentialRampToValueAtTime(1650, now + 0.16);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    src.start(now);
    src.stop(now + 0.24);
  }

  /** Tactile ceramic/mechanical choice click */
  public playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.045);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  /** Ultra-subtle felt hover tick */
  public playHover(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.025);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  /** Dual-pulse lub-dub heartbeat for timed dilemmas */
  public playHeartbeat(intensity = 0.65): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const vol = Math.min(0.45, Math.max(0.12, intensity * 0.36));

    const pulse = (offset: number, startHz: number, endHz: number, gainPeak: number) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startHz, now + offset);
      osc.frequency.exponentialRampToValueAtTime(endHz, now + offset + 0.12);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(gainPeak, now + offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);

      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + offset);
      osc.stop(now + offset + 0.18);
    };

    pulse(0, 66, 36, vol);
    pulse(0.18, 56, 32, vol * 0.72);
  }

  /** Short escapement tick during probability roll */
  public playRollTick(step: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420 + (step % 5) * 65, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.075, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  /** Probability resolution chord */
  public playRollResult(success: boolean): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const freqs = success ? [329.63, 440.0, 554.37] : [220.0, 233.08, 311.13];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = f;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + idx * 0.04);
      g.gain.linearRampToValueAtTime(0.07, now + idx * 0.04 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.75);

      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.04);
      osc.stop(now + 0.8);
    });
  }

  /** Warm pentatonic harmonic chime on keepsake / memory unlock */
  public playMemoryUnlock(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.085;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.085, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 1.15);

      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 1.2);
    });
  }

  /** Resonant editorial finale chord */
  public playEndingChime(mood: Atmosphere = 'amber'): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const chord =
      mood === 'crimson'
        ? [196.0, 233.08, 293.66, 392.0]
        : [261.63, 329.63, 392.0, 493.88, 587.33];

    chord.forEach((freq, idx) => {
      const t = now + idx * 0.11;
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.075, t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0006, t + 2.4);

      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 2.5);
    });
  }

  /** Crisp Rupiah coin / cash chime */
  public playCoin(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    [987.77, 1318.51].forEach((freq, i) => {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.08, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.24);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  }

  /** Upbeat confirmation chime for quiz/mini-game hits */
  public playCorrect(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const t = now + i * 0.06;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.085, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.28);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  /** Soft wooden buzz for wrong answer / miss */
  public playWrong(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(125, now + 0.22);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.25);
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.27);
  }

  /** Tactile ink-stamp thump for achievements & official decrees */
  public playStamp(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.18);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public getCurrentMood(): Atmosphere {
    return this.currentMood;
  }
}

export const soundEngine = new ProceduralAudioEngine();

export function triggerHaptic(pattern: number | number[] = 12): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore unsupported devices
    }
  }
}
