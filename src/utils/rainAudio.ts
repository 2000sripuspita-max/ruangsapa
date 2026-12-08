class AmbientRainEngine {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private sourceNode: AudioBufferSourceNode | null = null;
  private isPlaying = false;

  public start(volume = 0.35): boolean {
    if (this.isPlaying) return true;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);

    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 1150;

    const highpass = this.ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 160;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.02, volume * 0.45), this.ctx.currentTime + 0.6);

    source.connect(highpass);
    highpass.connect(lowpass);
    lowpass.connect(gain);
    gain.connect(this.ctx.destination);

    source.start(0);
    this.sourceNode = source;
    this.gainNode = gain;
    this.isPlaying = true;
    return true;
  }

  public setVolume(volume: number): void {
    if (this.ctx && this.gainNode && this.isPlaying) {
      this.gainNode.gain.setTargetAtTime(Math.max(0.01, volume * 0.45), this.ctx.currentTime, 0.1);
    }
  }

  public stop(): void {
    if (!this.isPlaying) return;
    try {
      if (this.ctx && this.gainNode) {
        this.gainNode.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
      }
      const sourceToStop = this.sourceNode;
      setTimeout(() => {
        try {
          sourceToStop?.stop();
          sourceToStop?.disconnect();
        } catch {
          // ignore
        }
      }, 220);
    } finally {
      this.sourceNode = null;
      this.isPlaying = false;
    }
  }
}

class CozyLofiPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private step = 0;
  private isPlaying = false;

  // Warm lo-fi maj7 chord progression frequencies (Cmaj7 -> Am7 -> Fmaj7 -> G6)
  private chords = [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 329.63],
  ];

  private playChord(freqs: number[]) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(680, now);

      const startDelay = idx * 0.04;
      noteGain.gain.setValueAtTime(0.0001, now + startDelay);
      noteGain.gain.linearRampToValueAtTime(0.055, now + startDelay + 0.35);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 3.2);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now + startDelay);
      osc.stop(now + 3.3);
    });
  }

  public start(volume = 0.5): boolean {
    if (this.isPlaying) return true;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.05, volume), this.ctx.currentTime);
    gain.connect(this.ctx.destination);
    this.masterGain = gain;

    this.step = 0;
    this.playChord(this.chords[0]);
    this.intervalId = window.setInterval(() => {
      this.step = (this.step + 1) % this.chords.length;
      this.playChord(this.chords[this.step]);
    }, 3100);

    this.isPlaying = true;
    return true;
  }

  public stop(): void {
    if (!this.isPlaying) return;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.2);
    }
    this.isPlaying = false;
  }
}

export const rainAudio = new AmbientRainEngine();
export const lofiAudio = new CozyLofiPlayer();
