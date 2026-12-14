// Web Audio API Synthesizer for Cute Sound Effects and Chiptune Background Music

class SoundManager {
  private ctx: AudioContext | null = null;
  private sfxEnabled: boolean = true;
  private bgmEnabled: boolean = true;
  private masterVolume: number = 0.25;
  private bgmAudio: HTMLAudioElement | null = null;
  private isBgmPlaying: boolean = false;
  private currentTrack: 'adventure' | 'cozy' = 'adventure';

  private synthBgmTimer: number | null = null;
  private synthStep: number = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      const enableAudioOnUserGesture = () => {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
        if (this.bgmEnabled && !this.isBgmPlaying) {
          this.startBgm();
        }
      };
      window.addEventListener('pointerdown', enableAudioOnUserGesture);
      window.addEventListener('keydown', enableAudioOnUserGesture);
      window.addEventListener('click', enableAudioOnUserGesture);
    }
  }

  private initBgmAudio() {
    if (!this.bgmAudio && typeof window !== 'undefined') {
      this.bgmAudio = new Audio('/BGM.mp3');
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = 0.35 * this.masterVolume;
    }
  }

  public getBgmTrack(): 'adventure' | 'cozy' {
    return this.currentTrack;
  }

  public setBgmTrack(track: 'adventure' | 'cozy') {
    if (this.currentTrack === track) return;
    this.currentTrack = track;
    if (this.isBgmPlaying) {
      this.stopBgm();
      this.startBgm();
    }
  }

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public getSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public setBgmEnabled(enabled: boolean) {
    this.bgmEnabled = enabled;
    if (enabled) {
      this.startBgm();
    } else {
      this.stopBgm();
    }
  }

  public getBgmEnabled(): boolean {
    return this.bgmEnabled;
  }

  public setVolume(vol: number) {
    this.masterVolume = Math.max(0, Math.min(1, vol));
    if (this.bgmAudio) {
      this.bgmAudio.volume = 0.35 * this.masterVolume;
    }
  }

  public getVolume(): number {
    return this.masterVolume;
  }

  // Play "Yes" Option Sound (「是」選擇音效 - 明亮歡快叮咚雙音)
  public playYes() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const notes = [659.25, 880.00]; // E5 -> A5 upbeat chime
    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;

      const startTime = this.ctx.currentTime + idx * 0.07;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.3 * this.masterVolume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.18);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.18);
    });
  }

  // Play "No" Option Sound (「否」選擇音效 - 圓潤木塊雙聲)
  public playNo() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const notes = [392.00, 329.63]; // G4 -> E4 gentle double pop
    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.value = freq;

      const startTime = this.ctx.currentTime + idx * 0.08;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.28 * this.masterVolume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.16);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.16);
    });
  }

  // Play "Next Question" Sound (「進入下一題」過場音效 - 歡快滑躍流暢過場)
  public playNextQuestion() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.18); // Rapid rise to C6

    gain.gain.setValueAtTime(0.3 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  }

  // Play Cute Pop Click (木塊水滴啵啵聲)
  public playClick() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(1318.51, this.ctx.currentTime + 0.06); // E6 pop chirp

    gain.gain.setValueAtTime(0.25 * this.masterVolume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.06);
  }

  // Play Character Boing Hop Jump (卡通彈跳Q彈聲)
  public playHop() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(261.63, now); // C4
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.14); // Slide up to A5

    gain.gain.setValueAtTime(0.35 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.14);
  }

  // Play Childlike Marimba Correct Chime (童趣木琴正確音效)
  public playCorrect() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    // Upbeat Arpeggio: C5, E5, G5, B5, C6
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      const startTime = this.ctx.currentTime + idx * 0.06;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.28 * this.masterVolume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.28);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.28);
    });
  }

  // Play Cute Game "Oops / Wrong / Error" Sound Effect (童趣軟萌 Q 彈錯誤雙音 - 下降波形與嘟嘟錯音)
  public playWrong() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    // First low tone: Pitch slides down quickly from Eb4 (311.13Hz) to C4 (261.63Hz)
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(311.13, now);
    osc1.frequency.exponentialRampToValueAtTime(261.63, now + 0.12);

    gain1.gain.setValueAtTime(0, now);
    gain1.gain.linearRampToValueAtTime(0.22 * this.masterVolume, now + 0.015);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);

    osc1.start(now);
    osc1.stop(now + 0.14);

    // Second lower tone: Pitch slides down from B3 (246.94Hz) to G3 (196.00Hz)
    const t2 = now + 0.12;
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();

    osc2.type = 'square';
    osc2.frequency.setValueAtTime(246.94, t2);
    osc2.frequency.exponentialRampToValueAtTime(196.00, t2 + 0.18);

    gain2.gain.setValueAtTime(0, t2);
    gain2.gain.linearRampToValueAtTime(0.2 * this.masterVolume, t2 + 0.015);
    gain2.gain.exponentialRampToValueAtTime(0.001, t2 + 0.2);

    osc2.connect(gain2);
    gain2.connect(this.ctx.destination);

    osc2.start(t2);
    osc2.stop(t2 + 0.2);
  }

  // Play Starlight Treasure Sparkle Sound (冒險寶箱星光亮晶晶音效)
  public playUnlock() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const freqs = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    freqs.forEach((f, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = f;

      const t = this.ctx.currentTime + i * 0.05;
      gain.gain.setValueAtTime(0.25 * this.masterVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.22);
    });
  }

  // Play Adventurous Victory Fanfare (童趣冒險大勝利音效)
  public playVictory() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const sequence = [
      { f: 523.25, d: 0.12, t: 0 },    // C5
      { f: 659.25, d: 0.12, t: 0.12 }, // E5
      { f: 783.99, d: 0.12, t: 0.24 }, // G5
      { f: 1046.5, d: 0.25, t: 0.36 }, // C6
      { f: 880.00, d: 0.12, t: 0.62 }, // A5
      { f: 1046.5, d: 0.45, t: 0.74 }, // C6
    ];

    sequence.forEach(({ f, d, t }) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.value = f;

      const startTime = this.ctx.currentTime + t;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.25 * this.masterVolume, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + d);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + d);
    });
  }

  // Tax Protection Ombudsman Shield Sound (納保官智慧防護罩音效)
  public playTaxProtection() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 880, 1046.5];
    notes.forEach((f, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;

      const t = this.ctx.currentTime + i * 0.07;
      gain.gain.setValueAtTime(0.25 * this.masterVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.25);
    });
  }

  // Synthesized Energetic Marching Background Music Loop (進行曲風格歡快背景音樂)
  private startSynthBgm() {
    if (this.synthBgmTimer !== null) return;
    this.initCtx();
    if (!this.ctx) return;

    this.synthStep = 0;
    const stepDuration = 120; // 125 BPM crisp marching cadence

    // Cheerful Marching Melody (進行曲主旋律 - C Major March)
    const melody = [
      523.25, 523.25, 659.25, 783.99, 1046.50, 1046.50, 987.77, 880.00,
      783.99, 659.25, 783.99, 880.00,  783.99, 659.25, 587.33, 523.25,
      659.25, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1046.50, 987.77,
      880.00, 1046.50, 783.99, 659.25,  587.33, 659.25, 523.25, 523.25
    ];

    // Marching "Oom-Pah" Bass (與主音/五度音交替的進行曲低音)
    const bassRoot = [
      130.81, 196.00, 130.81, 196.00, 130.81, 196.00, 174.61, 220.00,
      196.00, 146.83, 196.00, 146.83, 130.81, 196.00, 130.81, 196.00,
      164.81, 220.00, 164.81, 220.00, 174.61, 220.00, 196.00, 146.83,
      174.61, 220.00, 196.00, 146.83, 130.81, 196.00, 130.81, 196.00
    ];

    this.synthBgmTimer = window.setInterval(() => {
      if (!this.bgmEnabled || !this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      const now = this.ctx.currentTime;
      const step = this.synthStep % 32;

      // 1. Brass-like Marching Melody (銅管風格主旋律)
      const freq = melody[step];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06 * this.masterVolume, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.16);

      // 2. Marching "Oom-Pah" Bass on every beat (進行曲腳步低音)
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();

      bassOsc.type = step % 2 === 0 ? 'triangle' : 'sine';
      bassOsc.frequency.value = bassRoot[step];

      bassGain.gain.setValueAtTime(0, now);
      bassGain.gain.linearRampToValueAtTime(0.1 * this.masterVolume, now + 0.01);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      bassOsc.connect(bassGain);
      bassGain.connect(this.ctx.destination);

      bassOsc.start(now);
      bassOsc.stop(now + 0.14);

      // 3. Crisp Snare Drum March Accent (進行曲小軍鼓/節奏點打擊)
      if (step % 2 === 1) {
        const snareOsc = this.ctx.createOscillator();
        const snareGain = this.ctx.createGain();

        snareOsc.type = 'square';
        snareOsc.frequency.setValueAtTime(1200, now);
        snareOsc.frequency.exponentialRampToValueAtTime(200, now + 0.04);

        snareGain.gain.setValueAtTime(0.025 * this.masterVolume, now);
        snareGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

        snareOsc.connect(snareGain);
        snareGain.connect(this.ctx.destination);

        snareOsc.start(now);
        snareOsc.stop(now + 0.04);
      }

      this.synthStep++;
    }, stepDuration);

    this.isBgmPlaying = true;
  }

  private stopSynthBgm() {
    if (this.synthBgmTimer !== null) {
      clearInterval(this.synthBgmTimer);
      this.synthBgmTimer = null;
    }
  }

  // Background Music Player (BGM from https://service-1048123778793.asia-south1.run.app/)
  private startBgm() {
    if (!this.bgmEnabled) return;
    this.initBgmAudio();

    if (this.bgmAudio) {
      this.bgmAudio.volume = 0.35 * this.masterVolume;
      this.bgmAudio.play().then(() => {
        this.isBgmPlaying = true;
        this.stopSynthBgm();
      }).catch((err) => {
        console.warn('Local BGM play failed, attempting remote fallback:', err);
        if (this.bgmAudio) {
          this.bgmAudio.src = 'https://service-1048123778793.asia-south1.run.app/BGM.mp3';
          this.bgmAudio.play().then(() => {
            this.isBgmPlaying = true;
            this.stopSynthBgm();
          }).catch(() => {
            this.isBgmPlaying = false;
            this.startSynthBgm();
          });
        }
      });
    } else {
      this.startSynthBgm();
    }
  }

  private stopBgm() {
    if (this.bgmAudio) {
      this.bgmAudio.pause();
    }
    this.stopSynthBgm();
    this.isBgmPlaying = false;
  }
}

export const soundManager = new SoundManager();
