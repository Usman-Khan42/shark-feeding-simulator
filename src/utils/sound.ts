/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundEffectsManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientOsc: OscillatorNode | null = null;
  private ambientOsc2: OscillatorNode | null = null;
  private isEnabled: boolean = false;
  private isMuted: boolean = false;

  constructor() {
    // Audio context is lazy initialized on first interaction
  }

  private init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      
      // Start ambient ocean drone if enabled
      if (this.isEnabled && !this.isMuted) {
        this.startAmbientDrone();
      }
    } catch (e) {
      console.warn("Failed to initialize AudioContext:", e);
    }
  }

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    this.isMuted = !enabled;
    this.init();

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isEnabled && !this.isMuted) {
      this.startAmbientDrone();
    } else {
      this.stopAmbientDrone();
    }
  }

  public toggleMute() {
    this.setEnabled(!this.isEnabled);
    return this.isEnabled;
  }

  public getIsEnabled() {
    return this.isEnabled;
  }

  private startAmbientDrone() {
    if (!this.ctx || !this.masterGain) return;
    this.stopAmbientDrone();

    try {
      // High-end ambient ocean drone:
      // A mixture of two low-frequency oscillators modulated slowly
      this.ambientOsc = this.ctx.createOscillator();
      this.ambientOsc2 = this.ctx.createOscillator();
      this.ambientFilter = this.ctx.createBiquadFilter();
      
      const droneGain = this.ctx.createGain();
      droneGain.gain.setValueAtTime(0.12, this.ctx.currentTime); // Soft drone

      this.ambientOsc.type = 'sine';
      this.ambientOsc.frequency.setValueAtTime(45, this.ctx.currentTime); // Very low rumble

      this.ambientOsc2.type = 'triangle';
      this.ambientOsc2.frequency.setValueAtTime(56, this.ctx.currentTime); // Ocean floor texture

      this.ambientFilter.type = 'lowpass';
      this.ambientFilter.frequency.setValueAtTime(120, this.ctx.currentTime);
      this.ambientFilter.Q.setValueAtTime(1, this.ctx.currentTime);

      this.ambientOsc.connect(this.ambientFilter);
      this.ambientOsc2.connect(this.ambientFilter);
      this.ambientFilter.connect(droneGain);
      droneGain.connect(this.masterGain);

      this.ambientOsc.start();
      this.ambientOsc2.start();

      // Soft LFO modulation for waves rolling over
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.1, this.ctx.currentTime); // 10 second wave cycle
      lfoGain.gain.setValueAtTime(15, this.ctx.currentTime); // Modulate filter cutoff

      lfo.connect(lfoGain);
      lfoGain.connect(this.ambientFilter.frequency);
      lfo.start();

      // Keep reference to stop LFO too
      (this.ambientOsc as any).lfo = lfo;
      (this.ambientOsc as any).droneGain = droneGain;
    } catch (e) {
      console.warn("Could not start ambient audio:", e);
    }
  }

  private stopAmbientDrone() {
    try {
      if (this.ambientOsc) {
        this.ambientOsc.stop();
        if ((this.ambientOsc as any).lfo) {
          (this.ambientOsc as any).lfo.stop();
        }
        this.ambientOsc.disconnect();
        this.ambientOsc = null;
      }
      if (this.ambientOsc2) {
        this.ambientOsc2.stop();
        this.ambientOsc2.disconnect();
        this.ambientOsc2 = null;
      }
      if (this.ambientFilter) {
        this.ambientFilter.disconnect();
        this.ambientFilter = null;
      }
    } catch (e) {
      console.warn("Could not stop ambient drone cleanly:", e);
    }
  }

  public playBlobSplash() {
    this.init();
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;

    try {
      const now = this.ctx.currentTime;
      // Splash: white-noise burst combined with a falling low sine wave
      // Create noise buffer
      const bufferSize = this.ctx.sampleRate * 0.4; // 400ms buffer
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseNode = this.ctx.createBufferSource();
      noiseNode.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(400, now);
      filter.frequency.exponentialRampToValueAtTime(150, now + 0.3);
      filter.Q.setValueAtTime(3, now);

      const splashGain = this.ctx.createGain();
      splashGain.gain.setValueAtTime(0.25, now);
      splashGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      noiseNode.connect(filter);
      filter.connect(splashGain);
      splashGain.connect(this.masterGain);
      noiseNode.start(now);

      // Deep plunge sound
      const plungeOsc = this.ctx.createOscillator();
      const plungeGain = this.ctx.createGain();
      plungeOsc.type = 'sine';
      plungeOsc.frequency.setValueAtTime(150, now);
      plungeOsc.frequency.exponentialRampToValueAtTime(60, now + 0.25);
      
      plungeGain.gain.setValueAtTime(0.35, now);
      plungeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      plungeOsc.connect(plungeGain);
      plungeGain.connect(this.masterGain);
      plungeOsc.start(now);
      plungeOsc.stop(now + 0.3);
    } catch (e) {
      console.error(e);
    }
  }

  public playMunchBite() {
    this.init();
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;

    try {
      const now = this.ctx.currentTime;
      // Multi-frequency bite munch sound: crunch (low pass noise) + dynamic chew
      // Biting snap (fast frequency snap)
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.12);

      oscGain.gain.setValueAtTime(0.5, now);
      oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

      osc.connect(oscGain);
      oscGain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.16);

      // Crunch noise
      const bufferSize = this.ctx.sampleRate * 0.15; // 150ms crunch
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(300, now);

      const crunchGain = this.ctx.createGain();
      crunchGain.gain.setValueAtTime(0.4, now);
      crunchGain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);

      noise.connect(filter);
      filter.connect(crunchGain);
      crunchGain.connect(this.masterGain);
      
      noise.start(now);
      noise.stop(now + 0.15);
    } catch (e) {
      console.error(e);
    }
  }

  public playBubbleBloop() {
    this.init();
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = 'sine';
      // Low base frequency popping up
      const rFactor = Math.random();
      const baseFreq = 400 + rFactor * 300;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.8, now + 0.1);

      oscGain.gain.setValueAtTime(0.08, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(oscGain);
      oscGain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch (e) {
      console.error(e);
    }
  }
}

export const SoundEffects = new SoundEffectsManager();
