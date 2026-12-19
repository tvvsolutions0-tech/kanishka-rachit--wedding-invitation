/**
 * Gentle, romantic Raag Yaman-inspired ambient synthesizer powered by Web Audio API.
 * Plays lush tanpura-like warm harmonics with soft plucked santoor/harp notes so
 * background music always works seamlessly on mobile and desktop without external MP3 failures.
 */

const YAMAN_NOTES_HZ = [
  261.63, // Sa (C4)
  293.66, // Re (D4)
  329.63, // Ga (E4)
  369.99, // Ma# (F#4)
  392.0,  // Pa (G4)
  440.0,  // Dha (A4)
  493.88, // Ni (B4)
  523.25, // Sa' (C5)
  587.33, // Re' (D5)
  659.25, // Ga' (E5)
  783.99, // Pa' (G5)
];

const MELODY_PHRASES: number[][] = [
  [0, 2, 4, 6, 7, 4, 2, 1],
  [2, 3, 4, 6, 7, 8, 7, 4],
  [4, 6, 8, 10, 8, 7, 6, 4],
  [1, 2, 4, 3, 2, 1, 0, -1],
  [4, 7, 9, 8, 7, 6, 4, 2],
];

class RoyalAmbientMusic {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private melodyTimer: number | null = null;
  private isPlaying = false;
  private phraseIndex = 0;
  private noteIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      const masterFilter = this.ctx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.value = 2100;
      masterFilter.Q.value = 0.7;

      this.masterGain.connect(masterFilter);
      masterFilter.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private startDrone(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || this.droneOscs.length > 0) return;

    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.09;
    this.droneGain.connect(master);

    // Warm Sa-Pa-Sa tanpura pad
    const freqs = [130.81, 196.0, 261.63];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = idx === 2 ? 3 : -2;

      filter.type = 'lowpass';
      filter.frequency.value = 520 + idx * 140;

      g.gain.value = idx === 0 ? 0.45 : idx === 1 ? 0.25 : 0.16;

      osc.connect(filter);
      filter.connect(g);
      g.connect(this.droneGain!);
      osc.start();
      this.droneOscs.push(osc);
    });
  }

  private playHarpNote(freq: number, volume = 0.16, duration = 3.2): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || !this.isPlaying) return;

    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const shimmerGain = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    shimmerGain.gain.setValueAtTime(0.0001, now);
    shimmerGain.gain.exponentialRampToValueAtTime(volume * 0.22, now + 0.05);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.72);

    osc1.connect(noteGain);
    osc2.connect(shimmerGain);
    noteGain.connect(master);
    shimmerGain.connect(master);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  public playChimeBloom(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const prevPlaying = this.isPlaying;
    this.isPlaying = true;
    const bloomFreqs = [392.0, 493.88, 523.25, 659.25, 783.99];
    bloomFreqs.forEach((f, idx) => {
      window.setTimeout(() => {
        if (!this.ctx || !this.masterGain) return;
        const wasPlaying = this.isPlaying;
        this.isPlaying = true;
        this.playHarpNote(f, 0.14, 3.6);
        this.isPlaying = wasPlaying;
      }, idx * 140);
    });
    if (!prevPlaying) {
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(
        0.42,
        ctx.currentTime + 0.6
      );
    }
  }

  private scheduleNextNote(): void {
    if (!this.isPlaying) return;

    const phrase = MELODY_PHRASES[this.phraseIndex % MELODY_PHRASES.length];
    const step = phrase[this.noteIndex];

    if (step >= 0 && step < YAMAN_NOTES_HZ.length) {
      const freq = YAMAN_NOTES_HZ[step];
      const gentleVolume = step >= 7 ? 0.11 : 0.15;
      this.playHarpNote(freq, gentleVolume, 3.8);

      // Occasional soft lower octave resonance on phrase starts
      if (this.noteIndex === 0) {
        this.playHarpNote(freq * 0.5, 0.07, 4.6);
      }
    }

    this.noteIndex += 1;
    let delayMs = 950 + Math.random() * 260;

    if (this.noteIndex >= phrase.length) {
      this.noteIndex = 0;
      this.phraseIndex = (this.phraseIndex + 1) % MELODY_PHRASES.length;
      delayMs = 1850;
    }

    this.melodyTimer = window.setTimeout(() => this.scheduleNextNote(), delayMs);
  }

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    this.isPlaying = true;
    this.startDrone();

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(0.42, now + 1.4);

    if (this.melodyTimer === null) {
      this.scheduleNextNote();
    }

    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  public getPlayingState(): boolean {
    return this.isPlaying;
  }
}

export const royalMusic = new RoyalAmbientMusic();
