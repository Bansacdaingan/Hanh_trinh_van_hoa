import type { EthnicGroupId } from '../types/cultural';

export interface FolkMelodyPlaybackNote {
  freq: number;
  dur: number;
  gap: number;
  overtone?: number;
}

export interface SubtitleCue {
  index: number;
  startMs: number;
}

export interface FolkMelodyPlaybackOptions {
  ethnicId?: EthnicGroupId;
  subtitleCues?: SubtitleCue[];
  onSubtitleStep?: (index: number) => void;
  onProgress?: (percent: number) => void;
}

export interface InstrumentShowcasePhrase {
  subtitleIndex: number;
  startMs: number;
  notes: Array<{ freq: number; dur: number; delaySec: number; gain?: number }>;
}

export interface InstrumentShowcaseOptions {
  phrases?: InstrumentShowcasePhrase[];
  onSubtitleStep?: (index: number) => void;
  onProgress?: (percent: number) => void;
  onComplete?: () => void;
}

class HighlandAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted: boolean = false;
  private activeNodes: Map<AudioScheduledSourceNode, AudioNode[]> = new Map();
  private transientNodes: Set<AudioScheduledSourceNode> = new Set();
  private activeTimers: Set<number> = new Set();
  private isResuming: boolean = false;
  private readonly maxConcurrentVoices = 48;

  constructor() {
    try {
      const saved = localStorage.getItem('tqn_audio_muted');
      if (saved === 'true') {
        this.muted = true;
      }
    } catch {
      // Ignore storage failures
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (!this.ctx) return null;

      if (this.ctx.state === 'closed') {
        return null;
      }

      if (this.ctx.state === 'suspended' && !this.isResuming) {
        this.isResuming = true;
        this.ctx
          .resume()
          .catch(() => {})
          .finally(() => {
            this.isResuming = false;
          });
      }

      if (!this.masterGain) {
        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
        compressor.knee.setValueAtTime(18, this.ctx.currentTime);
        compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
        compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
        compressor.release.setValueAtTime(0.18, this.ctx.currentTime);
        compressor.connect(this.ctx.destination);

        const master = this.ctx.createGain();
        master.gain.setValueAtTime(0.88, this.ctx.currentTime);
        master.connect(compressor);
        this.masterGain = master;

        // Warm mountain-hall ambient delay bus
        const send = this.ctx.createGain();
        send.gain.setValueAtTime(0.22, this.ctx.currentTime);
        const delay = this.ctx.createDelay(0.5);
        delay.delayTime.setValueAtTime(0.145, this.ctx.currentTime);
        const dampFilter = this.ctx.createBiquadFilter();
        dampFilter.type = 'lowpass';
        dampFilter.frequency.setValueAtTime(1750, this.ctx.currentTime);
        const feedback = this.ctx.createGain();
        feedback.gain.setValueAtTime(0.28, this.ctx.currentTime);

        send.connect(delay);
        delay.connect(dampFilter);
        dampFilter.connect(feedback);
        feedback.connect(delay);
        dampFilter.connect(master);

        this.reverbSend = send;
      }

      if (!this.noiseBuffer) {
        const length = Math.floor(this.ctx.sampleRate * 1.0);
        const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
        const channel = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
          channel[i] = Math.random() * 2 - 1;
        }
        this.noiseBuffer = buffer;
      }

      return this.ctx;
    } catch {
      return null;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (mute) {
      this.stopFolkPreview();
    }
    try {
      localStorage.setItem('tqn_audio_muted', String(mute));
    } catch {
      // Ignore storage failures
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  private scheduleTimer(fn: () => void, ms: number): void {
    if (typeof window === 'undefined') return;
    const id = window.setTimeout(() => {
      this.activeTimers.delete(id);
      fn();
    }, Math.max(0, ms));
    this.activeTimers.add(id);
  }

  public stopFolkPreview(): void {
    if (typeof window !== 'undefined') {
      for (const id of this.activeTimers) {
        window.clearTimeout(id);
      }
    }
    this.activeTimers.clear();

    for (const [node, graphNodes] of this.activeNodes) {
      try {
        node.onended = null;
        node.stop();
      } catch {
        // Ignore already stopped nodes
      }
      this.disconnectNodes(graphNodes);
    }
    this.activeNodes.clear();
  }

  private disconnectNodes(nodes: AudioNode[]): void {
    for (const n of nodes) {
      try {
        n.disconnect();
      } catch {
        // Ignore already disconnected nodes
      }
    }
  }

  private canScheduleVoice(): boolean {
    const totalActive = this.activeNodes.size + this.transientNodes.size;
    if (totalActive < this.maxConcurrentVoices) return true;
    // Evict oldest transient voice if possible to prevent audio overload during rapid input
    const oldest = this.transientNodes.values().next().value;
    if (oldest) {
      this.transientNodes.delete(oldest);
      try {
        oldest.stop();
      } catch {
        // Ignore
      }
      return true;
    }
    return false;
  }

  private trackSource(
    node: AudioScheduledSourceNode,
    graphNodes: AudioNode[],
    track: boolean
  ) {
    if (track) {
      this.activeNodes.set(node, graphNodes);
    } else {
      this.transientNodes.add(node);
    }
    node.onended = () => {
      node.onended = null;
      if (track) {
        this.activeNodes.delete(node);
      } else {
        this.transientNodes.delete(node);
      }
      this.disconnectNodes(graphNodes);
    };
  }

  private playFilteredNoise(
    delaySec: number,
    durSec: number,
    centerFreq: number,
    q: number,
    gainPeak: number,
    track: boolean = false
  ) {
    const ctx = this.getContext();
    if (!ctx || !this.masterGain || !this.noiseBuffer) return;
    if (!Number.isFinite(centerFreq) || centerFreq <= 0 || !Number.isFinite(durSec) || durSec <= 0) {
      return;
    }
    if (!track && !this.canScheduleVoice()) return;

    try {
      const safeFreq = Math.max(40, Math.min(12000, centerFreq));
      const safeDur = Math.max(0.03, Math.min(10, durSec));
      const safePeak = Math.max(0.001, Math.min(0.6, Number.isFinite(gainPeak) ? gainPeak : 0.05));
      const safeQ = Math.max(0.1, Math.min(20, Number.isFinite(q) ? q : 1));
      const now = ctx.currentTime + Math.max(0, Number.isFinite(delaySec) ? delaySec : 0);
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(safeFreq, now);
      filter.Q.setValueAtTime(safeQ, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(safePeak, now + Math.min(0.012, safeDur * 0.35));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + safeDur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      if (this.reverbSend) {
        gain.connect(this.reverbSend);
      }

      this.trackSource(src, [src, filter, gain], track);
      src.start(now);
      src.stop(now + safeDur + 0.02);
    } catch {
      // Ignore audio errors
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.14,
    delay: number = 0,
    attack: number = 0.015,
    trackPreview: boolean = false,
    filterCutoff?: number
  ) {
    const ctx = this.getContext();
    if (!ctx || !this.masterGain) return;
    if (!Number.isFinite(freq) || freq <= 0 || !Number.isFinite(duration) || duration <= 0) {
      return;
    }
    if (!trackPreview && !this.canScheduleVoice()) return;

    try {
      const safeFreq = Math.max(40, Math.min(12000, freq));
      const safeDuration = Math.max(0.05, Math.min(12, duration));
      const safeVol = Math.max(0.001, Math.min(0.6, Number.isFinite(volume) ? volume : 0.1));
      const safeAttack = Math.max(0.002, Math.min(attack, safeDuration * 0.45));
      const now = ctx.currentTime + Math.max(0, Number.isFinite(delay) ? delay : 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const graphNodes: AudioNode[] = [osc, gain];

      osc.type = type;
      osc.frequency.setValueAtTime(safeFreq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(safeVol, now + safeAttack);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + safeDuration);

      if (filterCutoff && Number.isFinite(filterCutoff) && filterCutoff > 0) {
        const safeCutoff = Math.max(120, Math.min(16000, filterCutoff));
        const lpf = ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(safeCutoff, now);
        lpf.frequency.exponentialRampToValueAtTime(Math.max(120, safeCutoff * 0.32), now + safeDuration);
        osc.connect(lpf);
        lpf.connect(gain);
        graphNodes.push(lpf);
      } else {
        osc.connect(gain);
      }

      gain.connect(this.masterGain);
      if (this.reverbSend) {
        gain.connect(this.reverbSend);
      }

      this.trackSource(osc, graphNodes, trackPreview);
      osc.start(now);
      osc.stop(now + safeDuration + 0.05);
    } catch {
      // Ignore audio scheduling errors in restricted environments
    }
  }

  /**
   * Acoustic bronze gong synthesizer with authentic inharmonic partials and mallet thud.
   */
  private playBronzeGongNote(
    freq: number,
    durSec: number,
    delaySec: number,
    volume: number,
    damped: boolean,
    track: boolean
  ) {
    const decayScale = damped ? 0.68 : 1.18;
    const totalDur = Math.max(0.35, durSec * decayScale);

    // Soft leather-wrapped mallet thump
    this.playFilteredNoise(delaySec, 0.045, Math.min(480, freq * 2.2), 1.8, volume * 0.35, track);

    // Core fundamental + slight detuned beating pair for warm bronze shimmer
    this.playTone(freq, totalDur, 'triangle', volume, delaySec, 0.012, track, freq * 5);
    this.playTone(freq * 1.007, totalDur * 0.92, 'sine', volume * 0.55, delaySec + 0.006, 0.018, track);

    // Characteristic inharmonic bronze partials
    this.playTone(freq * 1.47, totalDur * 0.66, 'sine', volume * 0.32, delaySec + 0.004, 0.01, track);
    this.playTone(freq * 2.08, totalDur * 0.45, 'sine', volume * 0.16, delaySec + 0.004, 0.008, track);
    this.playTone(freq * 2.76, totalDur * 0.28, 'sine', volume * 0.08, delaySec + 0.004, 0.006, track);
  }

  /**
   * Bamboo air-column resonance for K'lông pút (hand-clapped tubes) and Đinh Tút (breath-blown pipes).
   */
  private playBambooWindNote(
    freq: number,
    durSec: number,
    delaySec: number,
    volume: number,
    handClapAir: boolean,
    track: boolean
  ) {
    // Breath or cupped-hand air burst at pipe mouth
    this.playFilteredNoise(
      delaySec,
      handClapAir ? 0.065 : 0.14,
      Math.min(1800, Math.max(520, freq * 2.1)),
      handClapAir ? 3.2 : 2.2,
      handClapAir ? volume * 0.48 : volume * 0.28,
      track
    );

    // Hollow fundamental + soft breathy 2nd harmonic
    this.playTone(
      freq,
      durSec,
      'sine',
      volume,
      delaySec + 0.01,
      handClapAir ? 0.038 : 0.055,
      track
    );
    this.playTone(
      freq * 2,
      durSec * 0.72,
      'sine',
      volume * 0.22,
      delaySec + 0.02,
      0.045,
      track
    );
    if (!handClapAir) {
      this.playTone(freq * 3, durSec * 0.48, 'sine', volume * 0.07, delaySec + 0.03, 0.04, track);
    }
  }

  /**
   * Bamboo slat percussion (Đàn T'rưng) with crisp woody knock & hollow tube overtone.
   */
  private playBambooXylophoneNote(
    freq: number,
    durSec: number,
    delaySec: number,
    volume: number,
    track: boolean
  ) {
    // Hard wooden mallet tap
    this.playFilteredNoise(delaySec, 0.025, Math.min(3400, freq * 3.4), 2.5, volume * 0.52, track);
    // Woody fundamental + bright bamboo overtone
    this.playTone(freq, Math.min(0.42, durSec * 0.9), 'triangle', volume, delaySec, 0.004, track, freq * 4.2);
    this.playTone(freq * 2.01, Math.min(0.24, durSec * 0.5), 'sine', volume * 0.26, delaySec, 0.004, track);
  }

  /**
   * Plucked gourd-resonator string synthesis (Đàn Brooc / Vrooc & Đàn Goong).
   */
  private playPluckedGourdStringNote(
    freq: number,
    durSec: number,
    delaySec: number,
    volume: number,
    brightGoong: boolean,
    track: boolean
  ) {
    // Crisp fingernail / bamboo pick transient
    this.playFilteredNoise(
      delaySec,
      0.018,
      brightGoong ? 2300 : 1600,
      2.4,
      volume * 0.36,
      track
    );

    // String harmonic richness filtered down naturally over decay
    this.playTone(
      freq,
      durSec * 1.15,
      'sawtooth',
      volume * 0.65,
      delaySec,
      0.006,
      track,
      brightGoong ? freq * 6 : freq * 4.4
    );
    this.playTone(freq, durSec * 1.25, 'triangle', volume * 0.72, delaySec, 0.006, track);
    this.playTone(freq * 2, durSec * 0.7, 'sine', volume * 0.22, delaySec + 0.005, 0.006, track);
  }

  /**
   * Hollow wooden drum pulse (Trống Hơ-gơr / Trống Làng Le).
   */
  private playWoodenDrumHit(delaySec: number, baseFreq: number, volume: number, track: boolean) {
    const ctx = this.getContext();
    if (!ctx || !this.masterGain) return;
    if (!Number.isFinite(baseFreq) || baseFreq <= 0) return;
    if (!track && !this.canScheduleVoice()) return;
    try {
      const safeFreq = Math.max(40, Math.min(1200, baseFreq));
      const safeVol = Math.max(0.001, Math.min(0.5, Number.isFinite(volume) ? volume : 0.09));
      const now = ctx.currentTime + Math.max(0, Number.isFinite(delaySec) ? delaySec : 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(safeFreq * 1.65, now);
      osc.frequency.exponentialRampToValueAtTime(safeFreq, now + 0.09);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(safeVol, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      osc.connect(gain);
      gain.connect(this.masterGain);
      this.trackSource(osc, [osc, gain], track);
      osc.start(now);
      osc.stop(now + 0.32);
    } catch {
      // Ignore
    }
  }

  /**
   * Dispatch a single note sculpted to match one of the 7 ethnic communities' signature acoustics.
   */
  private playEthnicInstrumentNote(
    ethnicId: EthnicGroupId | undefined,
    freq: number,
    durSec: number,
    delaySec: number,
    volume: number,
    fallbackWave: OscillatorType,
    track: boolean
  ) {
    switch (ethnicId) {
      case 'xo-dang':
        this.playBambooWindNote(freq, durSec, delaySec, volume, true, track);
        break;
      case 'ba-na':
        this.playBambooXylophoneNote(freq, durSec, delaySec, volume, track);
        break;
      case 'gie-trieng':
        this.playBambooWindNote(freq, durSec, delaySec, volume, false, track);
        break;
      case 'brau':
        this.playBronzeGongNote(freq, durSec, delaySec, volume * 1.05, false, track);
        break;
      case 'ro-mam':
        this.playBronzeGongNote(freq, durSec, delaySec, volume * 0.95, true, track);
        break;
      case 'hre':
        this.playPluckedGourdStringNote(freq, durSec, delaySec, volume, false, track);
        break;
      case 'gia-rai':
        this.playPluckedGourdStringNote(freq, durSec, delaySec, volume, true, track);
        break;
      default:
        this.playTone(freq, durSec, fallbackWave, volume, delaySec, 0.02, track);
        break;
    }
  }

  private scheduleSubtitleProgress(
    totalMs: number,
    subtitleCues?: SubtitleCue[],
    onSubtitleStep?: (index: number) => void,
    onProgress?: (percent: number) => void,
    onComplete?: () => void
  ) {
    if (subtitleCues && subtitleCues.length > 0 && onSubtitleStep) {
      for (const cue of subtitleCues) {
        this.scheduleTimer(() => {
          onSubtitleStep(cue.index);
        }, cue.startMs);
      }
    }

    if (onProgress && totalMs > 0) {
      const steps = Math.max(12, Math.min(48, Math.round(totalMs / 140)));
      for (let i = 1; i <= steps; i++) {
        const pct = Math.min(100, Math.round((i / steps) * 100));
        const atMs = Math.round((i / steps) * totalMs);
        this.scheduleTimer(() => onProgress(pct), atMs);
      }
    }

    if (onComplete) {
      this.scheduleTimer(() => {
        onProgress?.(100);
        onComplete();
      }, totalMs);
    }
  }

  /**
   * Plays a multi-measure pentatonic folk melody preview using authentic ethnic acoustic timbres
   * and drives optional synchronized ethnic-language subtitles.
   */
  public playFolkMelody(
    notes: FolkMelodyPlaybackNote[],
    waveType: OscillatorType = 'triangle',
    onComplete?: () => void,
    options?: FolkMelodyPlaybackOptions
  ): number {
    this.stopFolkPreview();
    if (this.muted || notes.length === 0) {
      onComplete?.();
      return 0;
    }

    const ethnicId = options?.ethnicId;
    let cursorSec = 0.05;

    notes.forEach((note, idx) => {
      this.playEthnicInstrumentNote(
        ethnicId,
        note.freq,
        note.dur,
        cursorSec,
        0.15,
        waveType,
        true
      );

      // Gentle rhythmic accompaniment drum/gong pulse on phrasing downbeats
      if (ethnicId === 'ba-na' && idx % 3 === 0) {
        this.playBronzeGongNote(164.81, 0.9, cursorSec, 0.06, true, true);
      } else if (ethnicId === 'ro-mam' && idx % 2 === 0) {
        this.playWoodenDrumHit(cursorSec, 82, 0.09, true);
      } else if (ethnicId === 'hre' && idx % 3 === 0) {
        this.playBronzeGongNote(196.0, 0.65, cursorSec, 0.05, true, true);
      } else if (ethnicId === 'gia-rai' && idx % 2 === 0) {
        this.playBronzeGongNote(146.83, 0.72, cursorSec, 0.055, true, true);
      }

      if (note.overtone && !ethnicId) {
        this.playTone(note.overtone, note.dur * 0.72, 'sine', 0.045, cursorSec + 0.015, 0.02, true);
      }

      cursorSec += note.gap;
    });

    const totalMs = Math.round((cursorSec + 0.45) * 1000);
    this.scheduleSubtitleProgress(
      totalMs,
      options?.subtitleCues,
      options?.onSubtitleStep,
      options?.onProgress,
      onComplete
    );
    return totalMs;
  }

  /**
   * Plays a rich multi-phase acoustic demonstration of an ethnic instrument with synchronized
   * ethnic-language & Vietnamese descriptive subtitles.
   */
  public playInstrumentShowcase(
    ethnicId: EthnicGroupId,
    options?: InstrumentShowcaseOptions
  ): number {
    this.stopFolkPreview();
    if (this.muted) {
      options?.onComplete?.();
      return 0;
    }

    const customPhrases = options?.phrases;
    const phrases: InstrumentShowcasePhrase[] =
      customPhrases && customPhrases.length > 0
        ? customPhrases
        : this.getDefaultInstrumentPhrases(ethnicId);

    let maxEndSec = 0;
    const subtitleCues: SubtitleCue[] = [];

    for (const phrase of phrases) {
      subtitleCues.push({ index: phrase.subtitleIndex, startMs: phrase.startMs });
      for (const n of phrase.notes) {
        this.playEthnicInstrumentNote(
          ethnicId,
          n.freq,
          n.dur,
          n.delaySec,
          n.gain ?? 0.16,
          'triangle',
          true
        );
        if (ethnicId === 'ro-mam') {
          this.playWoodenDrumHit(n.delaySec, 78, 0.09, true);
        } else if (ethnicId === 'ba-na' && Math.round(n.delaySec * 10) % 7 === 0) {
          this.playBronzeGongNote(164.81, 1.1, n.delaySec, 0.065, true, true);
        } else if (ethnicId === 'gia-rai' && n.delaySec > 1.8) {
          this.playBronzeGongNote(n.freq * 0.5, 0.75, n.delaySec, 0.075, true, true);
        }
        maxEndSec = Math.max(maxEndSec, n.delaySec + n.dur);
      }
    }

    const totalMs = Math.round((maxEndSec + 0.55) * 1000);
    this.scheduleSubtitleProgress(
      totalMs,
      subtitleCues,
      options?.onSubtitleStep,
      options?.onProgress,
      options?.onComplete
    );
    return totalMs;
  }

  private getDefaultInstrumentPhrases(ethnicId: EthnicGroupId): InstrumentShowcasePhrase[] {
    switch (ethnicId) {
      case 'xo-dang':
        return [
          {
            subtitleIndex: 0,
            startMs: 0,
            notes: [
              { freq: 293.66, dur: 0.65, delaySec: 0.05 },
              { freq: 329.63, dur: 0.6, delaySec: 0.58 },
              { freq: 392.0, dur: 0.75, delaySec: 1.12 }
            ]
          },
          {
            subtitleIndex: 1,
            startMs: 1850,
            notes: [
              { freq: 440.0, dur: 0.5, delaySec: 1.9 },
              { freq: 523.25, dur: 0.6, delaySec: 2.35 },
              { freq: 440.0, dur: 0.5, delaySec: 2.9 },
              { freq: 392.0, dur: 0.65, delaySec: 3.35 }
            ]
          },
          {
            subtitleIndex: 2,
            startMs: 4000,
            notes: [
              { freq: 329.63, dur: 0.65, delaySec: 4.05 },
              { freq: 293.66, dur: 1.25, delaySec: 4.6 }
            ]
          }
        ];
      case 'ba-na':
        return [
          {
            subtitleIndex: 0,
            startMs: 0,
            notes: [
              { freq: 523.25, dur: 0.3, delaySec: 0.05 },
              { freq: 587.33, dur: 0.3, delaySec: 0.3 },
              { freq: 659.25, dur: 0.32, delaySec: 0.55 },
              { freq: 783.99, dur: 0.42, delaySec: 0.8 }
            ]
          },
          {
            subtitleIndex: 1,
            startMs: 1450,
            notes: [
              { freq: 880.0, dur: 0.28, delaySec: 1.5 },
              { freq: 783.99, dur: 0.28, delaySec: 1.75 },
              { freq: 659.25, dur: 0.3, delaySec: 2.0 },
              { freq: 587.33, dur: 0.3, delaySec: 2.25 },
              { freq: 523.25, dur: 0.38, delaySec: 2.5 },
              { freq: 659.25, dur: 0.4, delaySec: 2.85 }
            ]
          },
          {
            subtitleIndex: 2,
            startMs: 3400,
            notes: [
              { freq: 587.33, dur: 0.35, delaySec: 3.45 },
              { freq: 523.25, dur: 0.75, delaySec: 3.8 }
            ]
          }
        ];
      case 'gie-trieng':
        return [
          {
            subtitleIndex: 0,
            startMs: 0,
            notes: [
              { freq: 261.63, dur: 0.78, delaySec: 0.05 },
              { freq: 329.63, dur: 0.78, delaySec: 0.65 }
            ]
          },
          {
            subtitleIndex: 1,
            startMs: 1500,
            notes: [
              { freq: 392.0, dur: 0.75, delaySec: 1.55 },
              { freq: 440.0, dur: 0.75, delaySec: 2.15 },
              { freq: 523.25, dur: 0.85, delaySec: 2.75 }
            ]
          },
          {
            subtitleIndex: 2,
            startMs: 3650,
            notes: [
              { freq: 261.63, dur: 1.35, delaySec: 3.7, gain: 0.11 },
              { freq: 392.0, dur: 1.35, delaySec: 3.75, gain: 0.11 },
              { freq: 523.25, dur: 1.35, delaySec: 3.8, gain: 0.11 }
            ]
          }
        ];
      case 'brau':
        return [
          {
            subtitleIndex: 0,
            startMs: 0,
            notes: [
              { freq: 130.81, dur: 1.5, delaySec: 0.05 },
              { freq: 196.0, dur: 1.4, delaySec: 0.9 }
            ]
          },
          {
            subtitleIndex: 1,
            startMs: 2150,
            notes: [
              { freq: 130.81, dur: 1.3, delaySec: 2.2 },
              { freq: 146.83, dur: 1.4, delaySec: 2.85 }
            ]
          },
          {
            subtitleIndex: 2,
            startMs: 4100,
            notes: [
              { freq: 130.81, dur: 1.75, delaySec: 4.15 },
              { freq: 196.0, dur: 1.65, delaySec: 4.65 }
            ]
          }
        ];
      case 'ro-mam':
        return [
          {
            subtitleIndex: 0,
            startMs: 0,
            notes: [
              { freq: 174.61, dur: 1.0, delaySec: 0.05 },
              { freq: 220.0, dur: 0.95, delaySec: 0.8 }
            ]
          },
          {
            subtitleIndex: 1,
            startMs: 1700,
            notes: [
              { freq: 261.63, dur: 0.9, delaySec: 1.75 },
              { freq: 220.0, dur: 0.85, delaySec: 2.45 },
              { freq: 196.0, dur: 0.95, delaySec: 3.1 }
            ]
          },
          {
            subtitleIndex: 2,
            startMs: 4000,
            notes: [
              { freq: 174.61, dur: 1.5, delaySec: 4.05 }
            ]
          }
        ];
      case 'hre':
        return [
          {
            subtitleIndex: 0,
            startMs: 0,
            notes: [
              { freq: 329.63, dur: 0.55, delaySec: 0.05 },
              { freq: 392.0, dur: 0.55, delaySec: 0.45 },
              { freq: 440.0, dur: 0.72, delaySec: 0.85 }
            ]
          },
          {
            subtitleIndex: 1,
            startMs: 1650,
            notes: [
              { freq: 523.25, dur: 0.55, delaySec: 1.7 },
              { freq: 440.0, dur: 0.5, delaySec: 2.15 },
              { freq: 392.0, dur: 0.55, delaySec: 2.6 },
              { freq: 293.66, dur: 0.65, delaySec: 3.05 }
            ]
          },
          {
            subtitleIndex: 2,
            startMs: 3750,
            notes: [
              { freq: 329.63, dur: 1.25, delaySec: 3.8 }
            ]
          }
        ];
      case 'gia-rai':
        return [
          {
            subtitleIndex: 0,
            startMs: 0,
            notes: [
              { freq: 196.0, dur: 0.65, delaySec: 0.05 },
              { freq: 246.94, dur: 0.55, delaySec: 0.45 },
              { freq: 293.66, dur: 0.65, delaySec: 0.85 }
            ]
          },
          {
            subtitleIndex: 1,
            startMs: 1550,
            notes: [
              { freq: 392.0, dur: 0.6, delaySec: 1.6 },
              { freq: 329.63, dur: 0.5, delaySec: 2.0 },
              { freq: 293.66, dur: 0.55, delaySec: 2.4 },
              { freq: 246.94, dur: 0.55, delaySec: 2.8 }
            ]
          },
          {
            subtitleIndex: 2,
            startMs: 3450,
            notes: [
              { freq: 196.0, dur: 1.25, delaySec: 3.5 },
              { freq: 293.66, dur: 1.15, delaySec: 3.85 }
            ]
          }
        ];
    }
  }

  /**
   * Short acoustic motif used as an immediate clue inside quiz cards or compact buttons.
   */
  public playInstrumentMotif(ethnicId: EthnicGroupId) {
    if (this.muted) return;
    this.stopFolkPreview();

    switch (ethnicId) {
      case 'brau':
        this.playBronzeGongNote(130.81, 1.5, 0, 0.17, false, true);
        this.playBronzeGongNote(196.0, 1.4, 0.48, 0.15, false, true);
        break;
      case 'xo-dang':
        [293.66, 329.63, 392.0, 440.0, 523.25].forEach((freq, idx) => {
          this.playBambooWindNote(freq, 0.52, idx * 0.18, 0.15, true, true);
        });
        break;
      case 'ba-na':
        [523.25, 587.33, 659.25, 783.99, 659.25, 587.33].forEach((freq, idx) => {
          this.playBambooXylophoneNote(freq, 0.3, idx * 0.14, 0.15, true);
        });
        this.playBronzeGongNote(164.81, 1.2, 0.1, 0.08, true, true);
        break;
      case 'gie-trieng':
        [261.63, 329.63, 392.0, 523.25].forEach((freq, idx) => {
          this.playBambooWindNote(freq, 0.78, idx * 0.2, 0.13, false, true);
        });
        break;
      case 'ro-mam':
        [174.61, 220.0, 261.63, 196.0].forEach((freq, idx) => {
          this.playBronzeGongNote(freq, 0.9, idx * 0.34, 0.14, true, true);
          this.playWoodenDrumHit(idx * 0.34, 80, 0.09, true);
        });
        break;
      case 'hre':
        [329.63, 392.0, 440.0, 392.0, 293.66, 329.63].forEach((freq, idx) => {
          this.playPluckedGourdStringNote(freq, 0.52, idx * 0.19, 0.15, false, true);
        });
        break;
      case 'gia-rai':
        [196.0, 246.94, 293.66, 392.0, 293.66, 246.94].forEach((freq, idx) => {
          this.playPluckedGourdStringNote(freq, 0.56, idx * 0.21, 0.15, true, true);
          if (idx % 2 === 0) {
            this.playBronzeGongNote(freq * 0.75, 0.65, idx * 0.21, 0.07, true, true);
          }
        });
        break;
    }
  }

  public playCorrectChime() {
    this.playTone(440, 0.25, 'sine', 0.12, 0, 0.01);
    this.playTone(554.37, 0.25, 'sine', 0.12, 0.09, 0.01);
    this.playTone(659.25, 0.45, 'sine', 0.13, 0.18, 0.01);
  }

  public playIncorrectChime() {
    this.playTone(220, 0.22, 'triangle', 0.11, 0, 0.01);
    this.playTone(185, 0.32, 'triangle', 0.11, 0.12, 0.01);
  }

  public playUnlockFanfare() {
    const notes = [261.63, 329.63, 392.0, 523.25];
    notes.forEach((f, idx) => {
      this.playTone(f, 0.65, 'triangle', 0.13, idx * 0.12, 0.015);
    });
  }

  public playLevelUpChime() {
    const notes = [261.63, 293.66, 349.23, 392.0, 440.0, 523.25];
    notes.forEach((f, idx) => {
      this.playTone(f, 0.72, 'sine', 0.12, idx * 0.09, 0.015);
      this.playTone(f * 0.5, 0.8, 'triangle', 0.06, idx * 0.09, 0.02);
    });
  }

  public playXoangBeat(downbeat: boolean = false) {
    this.playWoodenDrumHit(0, downbeat ? 92 : 124, downbeat ? 0.13 : 0.08, false);
    if (downbeat) {
      this.playBronzeGongNote(220, 0.42, 0.01, 0.06, true, false);
    }
  }

  public playDanceHit(perfect: boolean) {
    if (perfect) {
      this.playTone(523.25, 0.2, 'sine', 0.11, 0, 0.008);
      this.playTone(659.25, 0.26, 'sine', 0.1, 0.05, 0.008);
    } else {
      this.playTone(440, 0.18, 'sine', 0.09, 0, 0.008);
    }
  }

  public playCraftedNote(ethnicId: EthnicGroupId, freq: number, durSec: number = 0.55) {
    if (this.muted) return;
    this.playEthnicInstrumentNote(ethnicId, freq, durSec, 0, 0.16, 'triangle', false);
  }

  public playPageTurnSound() {
    if (this.muted) return;
    this.playFilteredNoise(0, 0.16, 1350, 1.4, 0.09, false);
    this.playTone(392, 0.18, 'sine', 0.04, 0.03, 0.01);
  }

  public playCraftStepSound() {
    if (this.muted) return;
    this.playFilteredNoise(0, 0.055, 1900, 2.2, 0.1, false);
    this.playTone(330, 0.14, 'triangle', 0.07, 0.01, 0.006);
  }

  public playWeaveShuttleSound(passIndex: number = 0) {
    if (this.muted) return;
    const pentatonic = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    const toneFreq = pentatonic[passIndex % pentatonic.length];
    this.playFilteredNoise(0, 0.07, 980, 1.8, 0.08, false);
    this.playWoodenDrumHit(0.05, 118, 0.075, false);
    this.playTone(toneFreq, 0.22, 'sine', 0.06, 0.04, 0.01);
  }
}

export const audioEngine = new HighlandAudioEngine();
