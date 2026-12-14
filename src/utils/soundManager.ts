// Web Audio API Synthesizer & Sample-Accurate BGM Engine
// Cross-platform consistent playback across Desktop, iOS Safari, and Android Chrome

const LOCAL_BGM_URL = '/BGM.mp3';
const REMOTE_BGM_URL = 'https://service-1048123778793.asia-south1.run.app/BGM.mp3';
const BGM_VOLUME_SCALE = 0.35;

class SoundManager {
  private ctx: AudioContext | null = null;
  private isAudioUnlocked: boolean = false;
  private sfxEnabled: boolean = true;
  private bgmEnabled: boolean = true;
  private masterVolume: number = 0.25;

  // Web Audio BGM state (primary path for identical timbre, tempo, pitch & iOS volume control)
  private bgmRawPromise: Promise<ArrayBuffer | null> | null = null;
  private bgmRawBuffer: ArrayBuffer | null = null;
  private bgmDecodedBuffer: AudioBuffer | null = null;
  private bgmDecodedSampleRate: number = 0;
  private bgmSourceNode: AudioBufferSourceNode | null = null;
  private bgmGainNode: GainNode | null = null;
  private bgmStartTime: number = 0;
  private bgmPauseOffset: number = 0;
  private isBgmLoading: boolean = false;
  private bgmStartToken: number = 0;

  // HTMLAudioElement fallback state
  private bgmAudio: HTMLAudioElement | null = null;
  private isBgmPlaying: boolean = false;
  private currentTrack: 'adventure' | 'cozy' = 'adventure';

  // Lookahead Web Audio Synth fallback state (sample-accurate clock, zero setInterval drift)
  private synthBgmTimer: number | null = null;
  private synthFilterNode: BiquadFilterNode | null = null;
  private synthGainNode: GainNode | null = null;
  private synthStep: number = 0;
  private synthNextNoteTime: number = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      // Pre-fetch BGM bytes early (does not require user gesture or AudioContext)
      this.prefetchBgmBytes();

      const enableAudioOnUserGesture = () => {
        this.configureAudioSession();
        const ctx = this.initCtx(true);

        if (this.bgmEnabled && !this.isBgmPlaying && !this.isBgmLoading) {
          this.startBgm();
        } else if (ctx && (ctx.state as string) !== 'running') {
          ctx.resume()
            .then(() => {
              if (this.bgmEnabled && !this.isBgmPlaying && !this.isBgmLoading) {
                this.startBgm();
              }
            })
            .catch(() => {});
        }
      };

      const events: Array<keyof WindowEventMap> = [
        'pointerdown',
        'touchstart',
        'touchend',
        'mousedown',
        'keydown',
        'click',
      ];
      events.forEach((evt) => {
        window.addEventListener(evt, enableAudioOnUserGesture, { passive: true });
      });

      // Resume AudioContext cleanly when returning to tab / unlocking mobile screen
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && this.ctx) {
          const state = this.ctx.state as string;
          if (state === 'suspended' || state === 'interrupted') {
            this.ctx.resume().catch(() => {});
          }
        }
      });
    }
  }

  private configureAudioSession() {
    if (typeof navigator !== 'undefined' && 'audioSession' in navigator) {
      try {
        const audioSession = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
        if (audioSession && audioSession.type !== 'playback') {
          audioSession.type = 'playback';
        }
      } catch {
        // Ignore if unsupported or restricted
      }
    }
  }

  private prefetchBgmBytes(): Promise<ArrayBuffer | null> {
    if (this.bgmRawBuffer) {
      return Promise.resolve(this.bgmRawBuffer);
    }
    if (this.bgmRawPromise) {
      return this.bgmRawPromise;
    }

    const fetchValidMp3 = async (url: string): Promise<ArrayBuffer | null> => {
      try {
        const res = await fetch(url, { cache: 'force-cache' });
        if (!res.ok) return null;
        const buf = await res.arrayBuffer();
        if (buf.byteLength < 1024) return null;
        // Sanity check for UTF-8 corruption (0xEF 0xBF 0xBD)
        const head = new Uint8Array(buf, 0, Math.min(16, buf.byteLength));
        if (head[0] === 0xef && head[1] === 0xbf && head[2] === 0xbd) {
          return null;
        }
        return buf;
      } catch {
        return null;
      }
    };

    this.bgmRawPromise = (async () => {
      const localBuf = await fetchValidMp3(LOCAL_BGM_URL);
      if (localBuf) {
        this.bgmRawBuffer = localBuf;
        return localBuf;
      }
      const remoteBuf = await fetchValidMp3(REMOTE_BGM_URL);
      if (remoteBuf) {
        this.bgmRawBuffer = remoteBuf;
        return remoteBuf;
      }
      return null;
    })();

    return this.bgmRawPromise;
  }

  private initCtx(fromUserGesture: boolean = false): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx({ latencyHint: 'interactive' });
        } catch {
          this.ctx = new AudioCtx();
        }
      }
    }

    if (this.ctx) {
      const state = this.ctx.state as string;
      if (state === 'suspended' || state === 'interrupted') {
        this.ctx.resume().catch(() => {});
      }

      // Unlock mobile Web Audio hardware session inside a direct user gesture
      if (fromUserGesture && !this.isAudioUnlocked) {
        try {
          const silentBuffer = this.ctx.createBuffer(1, 1, this.ctx.sampleRate);
          const source = this.ctx.createBufferSource();
          source.buffer = silentBuffer;
          source.connect(this.ctx.destination);
          source.start(0);
          this.isAudioUnlocked = true;
        } catch {
          // Will retry on next gesture
        }
      }
    }

    return this.ctx;
  }

  private decodeAudioDataSafe(ctx: AudioContext, arrayBuffer: ArrayBuffer): Promise<AudioBuffer> {
    // Always pass a cloned ArrayBuffer because decodeAudioData detaches the input buffer
    const cloned = arrayBuffer.slice(0);
    return new Promise((resolve, reject) => {
      try {
        const maybePromise = ctx.decodeAudioData(
          cloned,
          (decoded) => resolve(decoded),
          (err) => reject(err ?? new Error('decodeAudioData failed'))
        );
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise.then(resolve).catch(reject);
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  // Resample decoded AudioBuffer to exact AudioContext hardware sampleRate (44.1kHz <-> 48kHz)
  // Prevents mobile hardware/resampler mismatches from shifting pitch or tempo.
  private async normalizeSampleRate(
    ctx: AudioContext,
    decoded: AudioBuffer
  ): Promise<AudioBuffer> {
    if (decoded.sampleRate === ctx.sampleRate) {
      return decoded;
    }

    const OfflineCtx =
      window.OfflineAudioContext ||
      (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext })
        .webkitOfflineAudioContext;

    if (!OfflineCtx) {
      return decoded;
    }

    try {
      const targetLength = Math.max(1, Math.ceil(decoded.duration * ctx.sampleRate));
      const offline = new OfflineCtx(decoded.numberOfChannels, targetLength, ctx.sampleRate);
      const src = offline.createBufferSource();
      src.buffer = decoded;
      src.playbackRate.value = 1.0;
      src.connect(offline.destination);
      src.start(0);

      const rendered = await new Promise<AudioBuffer>((resolve, reject) => {
        let settled = false;
        offline.oncomplete = (ev) => {
          if (!settled) {
            settled = true;
            resolve(ev.renderedBuffer);
          }
        };
        try {
          const p = offline.startRendering();
          if (p && typeof p.then === 'function') {
            p.then((buf) => {
              if (!settled) {
                settled = true;
                resolve(buf);
              }
            }).catch((err) => {
              if (!settled) {
                settled = true;
                reject(err);
              }
            });
          }
        } catch (err) {
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      });

      return rendered;
    } catch {
      return decoded;
    }
  }

  private async ensureDecodedBgm(ctx: AudioContext): Promise<AudioBuffer | null> {
    if (this.bgmDecodedBuffer && this.bgmDecodedSampleRate === ctx.sampleRate) {
      return this.bgmDecodedBuffer;
    }

    const raw = await this.prefetchBgmBytes();
    if (!raw) return null;

    try {
      const decoded = await this.decodeAudioDataSafe(ctx, raw);
      const normalized = await this.normalizeSampleRate(ctx, decoded);
      this.bgmDecodedBuffer = normalized;
      this.bgmDecodedSampleRate = ctx.sampleRate;
      return normalized;
    } catch (err) {
      console.warn('Web Audio BGM decode failed, falling back:', err);
      return null;
    }
  }

  private initBgmAudio() {
    if (!this.bgmAudio && typeof window !== 'undefined') {
      const audio = new Audio(LOCAL_BGM_URL);
      audio.loop = true;
      audio.preload = 'auto';
      audio.setAttribute('playsinline', '');
      audio.defaultPlaybackRate = 1.0;
      audio.playbackRate = 1.0;
      const pitched = audio as HTMLAudioElement & {
        preservesPitch?: boolean;
        webkitPreservesPitch?: boolean;
        mozPreservesPitch?: boolean;
      };
      pitched.preservesPitch = true;
      pitched.webkitPreservesPitch = true;
      pitched.mozPreservesPitch = true;
      audio.volume = BGM_VOLUME_SCALE * this.masterVolume;
      this.bgmAudio = audio;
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
    if (this.bgmGainNode && this.ctx) {
      this.bgmGainNode.gain.setTargetAtTime(
        BGM_VOLUME_SCALE * this.masterVolume,
        this.ctx.currentTime,
        0.015
      );
    }
    if (this.synthGainNode && this.ctx) {
      this.synthGainNode.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.015);
    }
    if (this.bgmAudio) {
      this.bgmAudio.volume = BGM_VOLUME_SCALE * this.masterVolume;
    }
  }

  public getVolume(): number {
    return this.masterVolume;
  }

  // Play "Yes" Option Sound (「是」選擇音效 - 明亮歡快叮咚雙音)
  public playYes() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const notes = [659.25, 880.0]; // E5 -> A5 upbeat chime
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;

      const startTime = ctx.currentTime + idx * 0.07;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.3 * this.masterVolume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.18);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.185);
    });
  }

  // Play "No" Option Sound (「否」選擇音效 - 圓潤木塊雙聲)
  public playNo() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const notes = [392.0, 329.63]; // G4 -> E4 gentle double pop
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.value = freq;

      const startTime = ctx.currentTime + idx * 0.08;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.28 * this.masterVolume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.165);
    });
  }

  // Play "Next Question" Sound (「進入下一題」過場音效 - 歡快滑躍流暢過場)
  public playNextQuestion() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.18); // Rapid rise to C6

    gain.gain.setValueAtTime(0.3 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.185);
  }

  // Play Cute Pop Click (木塊水滴啵啵聲)
  public playClick() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(1318.51, now + 0.06); // E6 pop chirp

    gain.gain.setValueAtTime(0.25 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.065);
  }

  // Play Character Boing Hop Jump (卡通彈跳Q彈聲)
  public playHop() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(261.63, now); // C4
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.14); // Slide up to A5

    gain.gain.setValueAtTime(0.35 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.145);
  }

  // Play Childlike Marimba Correct Chime (童趣木琴正確音效)
  public playCorrect() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    // Upbeat Arpeggio: C5, E5, G5, B5, C6
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      const startTime = ctx.currentTime + idx * 0.06;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.28 * this.masterVolume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.285);
    });
  }

  // Play Cute Game "Oops / Wrong / Error" Sound Effect (童趣軟萌 Q 彈錯誤雙音 - 下降波形與嘟嘟錯音)
  public playWrong() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const now = ctx.currentTime;

    // First low tone: Pitch slides down quickly from Eb4 (311.13Hz) to C4 (261.63Hz)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(311.13, now);
    osc1.frequency.exponentialRampToValueAtTime(261.63, now + 0.12);

    gain1.gain.setValueAtTime(0.0001, now);
    gain1.gain.linearRampToValueAtTime(0.22 * this.masterVolume, now + 0.015);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);

    osc1.start(now);
    osc1.stop(now + 0.145);

    // Second lower tone: Pitch slides down from B3 (246.94Hz) to G3 (196.00Hz)
    const t2 = now + 0.12;
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();

    osc2.type = 'square';
    osc2.frequency.setValueAtTime(246.94, t2);
    osc2.frequency.exponentialRampToValueAtTime(196.0, t2 + 0.18);

    gain2.gain.setValueAtTime(0.0001, t2);
    gain2.gain.linearRampToValueAtTime(0.2 * this.masterVolume, t2 + 0.015);
    gain2.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.2);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc2.start(t2);
    osc2.stop(t2 + 0.205);
  }

  // Play Starlight Treasure Sparkle Sound (冒險寶箱星光亮晶晶音效)
  public playUnlock() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const freqs = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = f;

      const t = ctx.currentTime + i * 0.05;
      gain.gain.setValueAtTime(0.25 * this.masterVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.225);
    });
  }

  // Play Adventurous Victory Fanfare (童趣冒險大勝利音效)
  public playVictory() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const sequence = [
      { f: 523.25, d: 0.12, t: 0 }, // C5
      { f: 659.25, d: 0.12, t: 0.12 }, // E5
      { f: 783.99, d: 0.12, t: 0.24 }, // G5
      { f: 1046.5, d: 0.25, t: 0.36 }, // C6
      { f: 880.0, d: 0.12, t: 0.62 }, // A5
      { f: 1046.5, d: 0.45, t: 0.74 }, // C6
    ];

    sequence.forEach(({ f, d, t }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.value = f;

      const startTime = ctx.currentTime + t;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.25 * this.masterVolume, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + d);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + d + 0.005);
    });
  }

  // Tax Protection Ombudsman Shield Sound (納保官智慧防護罩音效)
  public playTaxProtection() {
    if (!this.sfxEnabled || this.masterVolume <= 0) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const notes = [523.25, 659.25, 880, 1046.5];
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;

      const t = ctx.currentTime + i * 0.07;
      gain.gain.setValueAtTime(0.25 * this.masterVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.255);
    });
  }

  // Synthesized Energetic Marching Background Music Loop (Fallback using sample-accurate Web Audio Lookahead Clock)
  private startSynthBgm() {
    if (this.synthBgmTimer !== null) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    if (!this.synthGainNode) {
      this.synthGainNode = ctx.createGain();
      this.synthGainNode.gain.setValueAtTime(this.masterVolume, ctx.currentTime);
      this.synthGainNode.connect(ctx.destination);
    } else {
      this.synthGainNode.gain.setValueAtTime(this.masterVolume, ctx.currentTime);
    }

    if (!this.synthFilterNode) {
      this.synthFilterNode = ctx.createBiquadFilter();
      this.synthFilterNode.type = 'lowpass';
      this.synthFilterNode.frequency.setValueAtTime(2800, ctx.currentTime);
      this.synthFilterNode.Q.setValueAtTime(0.7, ctx.currentTime);
      this.synthFilterNode.connect(this.synthGainNode);
    }

    this.synthStep = 0;
    const stepDurationSec = 0.12; // Exact 125 BPM crisp marching cadence
    const scheduleAheadSec = 0.15;
    const lookaheadMs = 25;
    this.synthNextNoteTime = ctx.currentTime + 0.05;

    // Cheerful Marching Melody (進行曲主旋律 - C Major March)
    const melody = [
      523.25, 523.25, 659.25, 783.99, 1046.5, 1046.5, 987.77, 880.0,
      783.99, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25,
      659.25, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1046.5, 987.77,
      880.0, 1046.5, 783.99, 659.25, 587.33, 659.25, 523.25, 523.25,
    ];

    // Marching "Oom-Pah" Bass (與主音/五度音交替的進行曲低音)
    const bassRoot = [
      130.81, 196.0, 130.81, 196.0, 130.81, 196.0, 174.61, 220.0,
      196.0, 146.83, 196.0, 146.83, 130.81, 196.0, 130.81, 196.0,
      164.81, 220.0, 164.81, 220.0, 174.61, 220.0, 196.0, 146.83,
      174.61, 220.0, 196.0, 146.83, 130.81, 196.0, 130.81, 196.0,
    ];

    const scheduleStep = (stepIndex: number, noteTime: number) => {
      if (!this.synthFilterNode || !this.synthGainNode) return;
      const step = stepIndex % 32;

      // 1. Brass-like Marching Melody (銅管風格主旋律 - 經低通濾波確保手機與電腦音色一致)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(melody[step], noteTime);

      gain.gain.setValueAtTime(0.0001, noteTime);
      gain.gain.linearRampToValueAtTime(0.06, noteTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.16);

      osc.connect(gain);
      gain.connect(this.synthFilterNode);
      osc.start(noteTime);
      osc.stop(noteTime + 0.165);

      // 2. Marching "Oom-Pah" Bass on every beat (進行曲腳步低音)
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = step % 2 === 0 ? 'triangle' : 'sine';
      bassOsc.frequency.setValueAtTime(bassRoot[step], noteTime);

      bassGain.gain.setValueAtTime(0.0001, noteTime);
      bassGain.gain.linearRampToValueAtTime(0.1, noteTime + 0.01);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.14);

      bassOsc.connect(bassGain);
      bassGain.connect(this.synthGainNode);
      bassOsc.start(noteTime);
      bassOsc.stop(noteTime + 0.145);

      // 3. Crisp Snare Drum March Accent (進行曲小軍鼓/節奏點打擊)
      if (step % 2 === 1) {
        const snareOsc = ctx.createOscillator();
        const snareGain = ctx.createGain();
        snareOsc.type = 'square';
        snareOsc.frequency.setValueAtTime(1200, noteTime);
        snareOsc.frequency.exponentialRampToValueAtTime(200, noteTime + 0.04);

        snareGain.gain.setValueAtTime(0.025, noteTime);
        snareGain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.04);

        snareOsc.connect(snareGain);
        snareGain.connect(this.synthFilterNode);
        snareOsc.start(noteTime);
        snareOsc.stop(noteTime + 0.045);
      }
    };

    this.synthBgmTimer = window.setInterval(() => {
      if (!this.bgmEnabled || !this.ctx) return;
      const state = this.ctx.state as string;
      if (state === 'suspended' || state === 'interrupted') {
        this.ctx.resume().catch(() => {});
        return;
      }

      // If tab was backgrounded, snap forward instead of bursting missed steps
      if (this.synthNextNoteTime < this.ctx.currentTime - 0.1) {
        this.synthNextNoteTime = this.ctx.currentTime + 0.04;
      }

      while (this.synthNextNoteTime < this.ctx.currentTime + scheduleAheadSec) {
        scheduleStep(this.synthStep, this.synthNextNoteTime);
        this.synthNextNoteTime += stepDurationSec;
        this.synthStep++;
      }
    }, lookaheadMs);

    this.isBgmPlaying = true;
  }

  private stopSynthBgm() {
    if (this.synthBgmTimer !== null) {
      clearInterval(this.synthBgmTimer);
      this.synthBgmTimer = null;
    }
  }

  private startWebAudioBufferBgm(ctx: AudioContext, buffer: AudioBuffer) {
    this.stopSynthBgm();
    if (this.bgmAudio) {
      this.bgmAudio.pause();
    }

    if (this.bgmSourceNode) {
      try {
        this.bgmSourceNode.stop();
        this.bgmSourceNode.disconnect();
      } catch {
        // Ignore already stopped
      }
      this.bgmSourceNode = null;
    }

    if (!this.bgmGainNode) {
      this.bgmGainNode = ctx.createGain();
      this.bgmGainNode.connect(ctx.destination);
    }
    this.bgmGainNode.gain.setValueAtTime(BGM_VOLUME_SCALE * this.masterVolume, ctx.currentTime);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.loopStart = 0;
    source.loopEnd = buffer.duration;
    source.playbackRate.setValueAtTime(1.0, ctx.currentTime);
    if (source.detune) {
      source.detune.setValueAtTime(0, ctx.currentTime);
    }

    source.connect(this.bgmGainNode);

    const offset = buffer.duration > 0 ? this.bgmPauseOffset % buffer.duration : 0;
    this.bgmStartTime = ctx.currentTime - offset;
    source.start(0, offset);

    this.bgmSourceNode = source;
    this.isBgmPlaying = true;
  }

  private startHtmlAudioFallback() {
    this.initBgmAudio();
    if (!this.bgmAudio) {
      this.startSynthBgm();
      return;
    }

    this.bgmAudio.volume = BGM_VOLUME_SCALE * this.masterVolume;
    this.bgmAudio.playbackRate = 1.0;
    this.bgmAudio
      .play()
      .then(() => {
        this.isBgmPlaying = true;
        this.stopSynthBgm();
      })
      .catch((err) => {
        console.warn('Local BGM play failed, attempting remote fallback:', err);
        if (this.bgmAudio && this.bgmAudio.src !== REMOTE_BGM_URL) {
          this.bgmAudio.src = REMOTE_BGM_URL;
          this.bgmAudio
            .play()
            .then(() => {
              this.isBgmPlaying = true;
              this.stopSynthBgm();
            })
            .catch(() => {
              this.isBgmPlaying = false;
              this.startSynthBgm();
            });
        } else {
          this.isBgmPlaying = false;
          this.startSynthBgm();
        }
      });
  }

  // Background Music Player (Web Audio API with Sample-Rate Normalization + HTMLAudio/Synth Fallbacks)
  private async startBgm() {
    if (!this.bgmEnabled || this.isBgmPlaying || this.isBgmLoading) return;

    const token = ++this.bgmStartToken;
    this.isBgmLoading = true;

    try {
      const ctx = this.initCtx();
      if (ctx) {
        if ((ctx.state as string) === 'suspended' || (ctx.state as string) === 'interrupted') {
          await ctx.resume().catch(() => {});
        }

        const buffer = await this.ensureDecodedBgm(ctx);
        if (token !== this.bgmStartToken || !this.bgmEnabled) {
          return;
        }

        if (buffer) {
          if (ctx.state === 'running') {
            this.startWebAudioBufferBgm(ctx, buffer);
          }
          return;
        }
      }

      if (token === this.bgmStartToken && this.bgmEnabled) {
        this.startHtmlAudioFallback();
      }
    } finally {
      this.isBgmLoading = false;
    }
  }

  private stopBgm() {
    this.bgmStartToken++;
    this.isBgmLoading = false;

    if (this.bgmSourceNode && this.ctx) {
      if (this.bgmDecodedBuffer && this.bgmDecodedBuffer.duration > 0) {
        const elapsed = Math.max(0, this.ctx.currentTime - this.bgmStartTime);
        this.bgmPauseOffset = elapsed % this.bgmDecodedBuffer.duration;
      }
      try {
        this.bgmSourceNode.stop();
        this.bgmSourceNode.disconnect();
      } catch {
        // Ignore already stopped
      }
      this.bgmSourceNode = null;
    }

    if (this.bgmAudio) {
      this.bgmAudio.pause();
    }

    this.stopSynthBgm();
    this.isBgmPlaying = false;
  }
}

export const soundManager = new SoundManager();
