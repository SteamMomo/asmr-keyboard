// Web Audio synthesis engine for mechanical keyboard sounds.
// Three profiles: thocky, clicky, creamy

const VOICE_POOL = 8;

export const PROFILES = {
  thocky: {
    noiseGain: 0.55,
    noiseDuration: 0.055,
    toneFreq: 200,
    toneGain: 0.35,
    toneDuration: 0.08,
    toneAttack: 0.002,
    toneDecay: 0.06,
    bottomOutGain: 0.22,
    bottomOutFreq: 110,
    pitchVariance: 40,
  },
  clicky: {
    noiseGain: 0.8,
    noiseDuration: 0.025,
    toneFreq: 900,
    toneGain: 0.5,
    toneDuration: 0.035,
    toneAttack: 0.001,
    toneDecay: 0.025,
    bottomOutGain: 0.1,
    bottomOutFreq: 200,
    pitchVariance: 60,
  },
  creamy: {
    noiseGain: 0.3,
    noiseDuration: 0.07,
    toneFreq: 160,
    toneGain: 0.28,
    toneDuration: 0.1,
    toneAttack: 0.004,
    toneDecay: 0.08,
    bottomOutGain: 0.15,
    bottomOutFreq: 90,
    pitchVariance: 30,
  },
};

export class AudioEngine {
  constructor() {
    this._ctx = null;
    this._masterGain = null;
    this._noiseBuffer = null;
    this._profile = PROFILES.thocky;
    this._volume = 0.8;
    this._enabled = true;
  }

  setProfile(name) {
    this._profile = PROFILES[name] || PROFILES.thocky;
  }

  setVolume(v) {
    this._volume = v;
    if (this._masterGain) this._masterGain.gain.setTargetAtTime(v, this._ctx.currentTime, 0.01);
  }

  setEnabled(v) {
    this._enabled = v;
  }

  _ensureContext() {
    if (this._ctx) return;
    this._ctx = new (window.AudioContext || window.webkitAudioContext)();
    this._masterGain = this._ctx.createGain();
    this._masterGain.gain.value = this._volume;
    this._masterGain.connect(this._ctx.destination);
    this._noiseBuffer = this._makeNoiseBuffer(0.5);
  }

  _makeNoiseBuffer(duration) {
    const sampleRate = this._ctx.sampleRate;
    const len = Math.ceil(sampleRate * duration);
    const buf = this._ctx.createBuffer(1, len, sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  playKeyDown(keyCode) {
    if (!this._enabled) return;
    this._ensureContext();
    if (this._ctx.state === 'suspended') this._ctx.resume();

    const p = this._profile;
    const now = this._ctx.currentTime;
    const pitchMult = 1 + (Math.random() - 0.5) * (p.pitchVariance / 1200);

    // Noise burst (switch travel sound)
    const noiseSource = this._ctx.createBufferSource();
    noiseSource.buffer = this._noiseBuffer;
    const noiseFilter = this._ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = p.toneFreq * 3;
    noiseFilter.Q.value = 0.8;
    const noiseGainNode = this._ctx.createGain();
    noiseGainNode.gain.setValueAtTime(p.noiseGain, now);
    noiseGainNode.gain.exponentialRampToValueAtTime(0.001, now + p.noiseDuration);
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGainNode);
    noiseGainNode.connect(this._masterGain);
    noiseSource.start(now);
    noiseSource.stop(now + p.noiseDuration + 0.01);

    // Tonal component (switch body resonance)
    const osc = this._ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = p.toneFreq * pitchMult;
    const toneGainNode = this._ctx.createGain();
    toneGainNode.gain.setValueAtTime(0, now);
    toneGainNode.gain.linearRampToValueAtTime(p.toneGain, now + p.toneAttack);
    toneGainNode.gain.exponentialRampToValueAtTime(0.001, now + p.toneDuration);
    osc.connect(toneGainNode);
    toneGainNode.connect(this._masterGain);
    osc.start(now);
    osc.stop(now + p.toneDuration + 0.01);
  }

  playKeyUp(keyCode) {
    if (!this._enabled) return;
    this._ensureContext();
    if (this._ctx.state === 'suspended') this._ctx.resume();

    const p = this._profile;
    const now = this._ctx.currentTime;
    const pitchMult = 1 + (Math.random() - 0.5) * (p.pitchVariance / 2000);

    // Softer noise for key release
    const noiseSource = this._ctx.createBufferSource();
    noiseSource.buffer = this._noiseBuffer;
    const noiseFilter = this._ctx.createBiquadFilter();
    noiseFilter.type = 'highpass';
    noiseFilter.frequency.value = p.toneFreq * 2;
    const noiseGainNode = this._ctx.createGain();
    noiseGainNode.gain.setValueAtTime(p.noiseGain * 0.35, now);
    noiseGainNode.gain.exponentialRampToValueAtTime(0.001, now + p.noiseDuration * 0.7);
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGainNode);
    noiseGainNode.connect(this._masterGain);
    noiseSource.start(now);
    noiseSource.stop(now + p.noiseDuration);

    // Higher pitch tone for return spring
    const osc = this._ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = p.bottomOutFreq * pitchMult * 1.5;
    const toneGainNode = this._ctx.createGain();
    toneGainNode.gain.setValueAtTime(p.bottomOutGain * 0.4, now);
    toneGainNode.gain.exponentialRampToValueAtTime(0.001, now + p.toneDuration * 0.5);
    osc.connect(toneGainNode);
    toneGainNode.connect(this._masterGain);
    osc.start(now);
    osc.stop(now + p.toneDuration * 0.5 + 0.01);
  }

  destroy() {
    if (this._ctx) {
      this._ctx.close();
      this._ctx = null;
    }
  }
}
