import { AUDIO_TRACKS } from '../data/kandyData';
import { clampVolume } from './kandyHelpers';

export type SoundMode = 'video' | 'cinematic' | 'nature' | 'birds';

class KandySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;

  private musicEl: HTMLAudioElement | null = null;
  private waterfallEl: HTMLAudioElement | null = null;
  private birdsEl: HTMLAudioElement | null = null;

  private enabled = false;
  private volume = 0.65;
  private mode: SoundMode = 'video';
  private pausedForModal = false;
  private fadeTimer: number | null = null;

  private ensureAudioElements() {
    if (typeof window === 'undefined') return;
    if (!this.musicEl) {
      this.musicEl = new Audio(AUDIO_TRACKS.cinematic);
      this.musicEl.loop = true;
      this.musicEl.crossOrigin = 'anonymous';
      this.musicEl.volume = 0;
    }
    if (!this.waterfallEl) {
      this.waterfallEl = new Audio(AUDIO_TRACKS.waterfall);
      this.waterfallEl.loop = true;
      this.waterfallEl.crossOrigin = 'anonymous';
      this.waterfallEl.volume = 0;
    }
    if (!this.birdsEl) {
      this.birdsEl = new Audio(AUDIO_TRACKS.birds);
      this.birdsEl.loop = true;
      this.birdsEl.crossOrigin = 'anonymous';
      this.birdsEl.volume = 0;
    }
  }

  private ensureWebAudioPad() {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);

      // Gentle warm D-A fifth temple drone pad at very subtle harmonic level
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      filter.connect(this.masterGain);

      this.droneOsc1 = this.ctx.createOscillator();
      this.droneOsc1.type = 'sine';
      this.droneOsc1.frequency.value = 146.83; // D3
      this.droneOsc1.connect(filter);
      this.droneOsc1.start();

      this.droneOsc2 = this.ctx.createOscillator();
      this.droneOsc2.type = 'triangle';
      this.droneOsc2.frequency.value = 220.0; // A3
      const osc2Gain = this.ctx.createGain();
      osc2Gain.gain.value = 0.25;
      this.droneOsc2.connect(osc2Gain);
      osc2Gain.connect(filter);
      this.droneOsc2.start();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
  }

  private smoothFadeElement(el: HTMLAudioElement | null, target: number, durationMs = 650) {
    if (!el) return;
    const start = el.volume;
    const clampedTarget = clampVolume(target);
    if (Math.abs(start - clampedTarget) < 0.01) {
      el.volume = clampedTarget;
      if (clampedTarget === 0 && !el.paused) el.pause();
      return;
    }
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = progress * (2 - progress);
      el.volume = clampVolume(start + (clampedTarget - start) * eased);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else if (clampedTarget === 0 && !el.paused) {
        el.pause();
      }
    };
    if (clampedTarget > 0 && el.paused) {
      void el.play().catch(() => undefined);
    }
    requestAnimationFrame(step);
  }

  private applyAudioState() {
    this.ensureAudioElements();
    const active = this.enabled && !this.pausedForModal;
    const effectiveVol = active ? this.volume : 0;

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      const padTarget = active && this.mode === 'cinematic' ? effectiveVol * 0.05 : 0;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(padTarget, now + 0.6);
    }

    if (this.fadeTimer) {
      window.clearTimeout(this.fadeTimer);
      this.fadeTimer = null;
    }

    if (!active) {
      this.smoothFadeElement(this.musicEl, 0);
      this.smoothFadeElement(this.waterfallEl, 0);
      this.smoothFadeElement(this.birdsEl, 0);
      return;
    }

    if (this.mode === 'cinematic') {
      this.smoothFadeElement(this.musicEl, effectiveVol * 0.65);
      this.smoothFadeElement(this.waterfallEl, effectiveVol * 0.12);
      this.smoothFadeElement(this.birdsEl, 0);
    } else if (this.mode === 'nature') {
      this.smoothFadeElement(this.musicEl, effectiveVol * 0.18);
      this.smoothFadeElement(this.waterfallEl, effectiveVol * 0.58);
      this.smoothFadeElement(this.birdsEl, effectiveVol * 0.35);
    } else if (this.mode === 'birds') {
      this.smoothFadeElement(this.musicEl, 0);
      this.smoothFadeElement(this.waterfallEl, effectiveVol * 0.14);
      this.smoothFadeElement(this.birdsEl, effectiveVol * 0.68);
    } else {
      // 'video' mode: hero/active video plays its original audio, subtle mountain air bed only
      this.smoothFadeElement(this.musicEl, 0);
      this.smoothFadeElement(this.waterfallEl, 0);
      this.smoothFadeElement(this.birdsEl, 0);
    }
  }

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (enabled) {
      this.ensureWebAudioPad();
    }
    this.applyAudioState();
  }

  public setVolume(vol: number) {
    this.volume = clampVolume(vol);
    this.applyAudioState();
  }

  public setMode(mode: SoundMode) {
    this.mode = mode;
    if (this.enabled) {
      this.ensureWebAudioPad();
    }
    this.applyAudioState();
  }

  public setPausedForModal(paused: boolean) {
    this.pausedForModal = paused;
    this.applyAudioState();
  }

  public getState() {
    return {
      enabled: this.enabled,
      volume: this.volume,
      mode: this.mode,
    };
  }
}

export const soundEngine = new KandySoundEngine();
