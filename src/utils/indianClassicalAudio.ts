/**
 * Web Audio API Indian Classical Flute & Sitar Synthesizer
 * Generates continuous meditative Indian Classical melodies (Raga Yaman / Bhupali)
 * with authentic tanpura drone, bansuri flute glides, sitar plucks, and temple chimes.
 * 100% reliable, zero external dependencies, no broken network audio files.
 */

class IndianClassicalAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private timerId: number | null = null;
  private tanpuraOscs: OscillatorNode[] = [];
  private noteIndex: number = 0;

  // Raga Bhupali / Yaman notes (in Hz, root D ~ 146.83 Hz)
  // Sa, Re, Ga, Pa, Dha, Sa' (major pentatonic with micro-ornamentation)
  private melodyNotes: { freq: number; duration: number; rest: number }[] = [
    { freq: 293.66, duration: 2.2, rest: 0.3 }, // D4 (Sa)
    { freq: 329.63, duration: 1.8, rest: 0.2 }, // E4 (Re)
    { freq: 369.99, duration: 2.6, rest: 0.4 }, // F#4 (Ga)
    { freq: 440.00, duration: 2.4, rest: 0.3 }, // A4 (Pa)
    { freq: 493.88, duration: 2.0, rest: 0.4 }, // B4 (Dha)
    { freq: 587.33, duration: 3.0, rest: 0.6 }, // D5 (Taar Sa)
    { freq: 493.88, duration: 1.6, rest: 0.2 }, // B4 (Dha)
    { freq: 440.00, duration: 2.2, rest: 0.3 }, // A4 (Pa)
    { freq: 369.99, duration: 2.8, rest: 0.4 }, // F#4 (Ga)
    { freq: 329.63, duration: 1.5, rest: 0.2 }, // E4 (Re)
    { freq: 293.66, duration: 3.5, rest: 0.8 }, // D4 (Sa sustain)
    { freq: 220.00, duration: 2.0, rest: 0.3 }, // A3 (Mandrasthayi Pa)
    { freq: 246.94, duration: 1.8, rest: 0.2 }, // B3 (Dha)
    { freq: 293.66, duration: 3.2, rest: 0.6 }, // D4 (Sa)
    { freq: 369.99, duration: 1.9, rest: 0.3 }, // F#4 (Ga)
    { freq: 440.00, duration: 2.5, rest: 0.5 }, // A4 (Pa)
  ];

  public init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.28, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public start() {
    this.init();
    if (this.isPlaying || !this.ctx || !this.masterGain) return;
    this.isPlaying = true;

    // Start Tanpura Drone
    this.startTanpuraDrone();

    // Start Flute & Sitar algorithmic sequence
    this.scheduleNextPhrase();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.stopTanpuraDrone();
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public setVolume(vol: number) {
    if (this.masterGain && this.ctx) {
      const clamped = Math.max(0, Math.min(1, vol));
      this.masterGain.gain.setTargetAtTime(clamped * 0.35, this.ctx.currentTime, 0.1);
    }
  }

  private startTanpuraDrone() {
    if (!this.ctx || !this.masterGain) return;

    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    this.droneGain.connect(this.masterGain);

    // Root D3 (146.83 Hz), Pa (220 Hz), Octave D4 (293.66 Hz), Sub Sa (73.41 Hz)
    const droneFreqs = [73.41, 146.83, 220.0, 293.66];

    droneFreqs.forEach((freq, idx) => {
      if (!this.ctx || !this.droneGain) return;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      // Sine + warm triangle for warm tanpura resonance
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Subtle slow detune chorus
      osc.detune.setValueAtTime((idx - 1.5) * 4, this.ctx.currentTime);

      // Periodic gentle swell
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.15 + idx * 0.05, this.ctx.currentTime);
      lfoGain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(oscGain.gain);
      lfo.start();

      oscGain.gain.setValueAtTime(0.08 / (idx + 1), this.ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(this.droneGain);

      osc.start();
      this.tanpuraOscs.push(osc);
    });
  }

  private stopTanpuraDrone() {
    this.tanpuraOscs.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignored
      }
    });
    this.tanpuraOscs = [];
    if (this.droneGain) {
      this.droneGain.disconnect();
      this.droneGain = null;
    }
  }

  /**
   * Plays bansuri bamboo flute note with breath envelope and gentle portamento vibrato
   */
  private playFluteNote(freq: number, duration: number) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Warm low-pass filter to emulate bamboo body
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 3.2, now);
    filter.Q.setValueAtTime(2.5, now);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle natural vibrato (starts after 0.4s)
    const vibrato = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    vibrato.frequency.setValueAtTime(5.2, now); // ~5 Hz natural vibrato
    vibratoGain.gain.setValueAtTime(0, now);
    vibratoGain.gain.setValueAtTime(0, now + 0.35);
    vibratoGain.gain.linearRampToValueAtTime(freq * 0.018, now + 0.9);
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    vibrato.start(now);
    vibrato.stop(now + duration);

    // Breath envelope: soft attack, gentle body, soft release
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.28);
    gain.gain.setValueAtTime(0.22, now + duration * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.1);
  }

  /**
   * Plays sitar plucking ornamentation
   */
  private playSitarPluck(freq: number) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);

    // Bright plucked attack with fast decay
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq * 2, now);
    filter.Q.setValueAtTime(4.0, now);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 1.0);
  }

  /**
   * Gentle auspicious temple bell chime
   */
  public playTempleBell() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    [1174.66, 1760.0, 2349.32].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09 / (i + 1), now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 3.0);
    });
  }

  private scheduleNextPhrase() {
    if (!this.isPlaying) return;

    const current = this.melodyNotes[this.noteIndex];
    this.playFluteNote(current.freq, current.duration);

    // Occasionally interleave a delicate sitar resonance
    if (this.noteIndex % 3 === 0) {
      setTimeout(() => {
        if (this.isPlaying) {
          this.playSitarPluck(current.freq * 1.5);
        }
      }, 400);
    }

    // Auspicious bell at beginning of raag cycle
    if (this.noteIndex === 0) {
      this.playTempleBell();
    }

    const nextDelay = (current.duration + current.rest) * 1000;
    this.noteIndex = (this.noteIndex + 1) % this.melodyNotes.length;

    this.timerId = window.setTimeout(() => {
      this.scheduleNextPhrase();
    }, nextDelay);
  }
}

export const indianAudioEngine = new IndianClassicalAudioEngine();
