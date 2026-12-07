// THE CLOCKWORK ATTIC — synthesised sound effects, no audio files.
// Every sound is a few WebAudio oscillators with an envelope. The context
// is created lazily on the first user gesture (browsers demand that), and
// everything is guarded so a headless run without audio still works.
export class Sfx {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (this.ctx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
    } catch { /* audio unavailable: stay silent */ }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  _tone(freq, dur, type = 'sine', vol = 0.12, when = 0, slideTo = null) {
    if (!this.ctx || this.muted) return;
    try {
      const t0 = this.ctx.currentTime + when;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
    } catch { /* ignore audio errors */ }
  }

  // Soft UI click.
  click() { this._tone(660, 0.07, 'triangle', 0.08); }

  // Denied / locked: a low dull thud.
  denied() { this._tone(140, 0.16, 'square', 0.06, 0, 90); }

  // Picking something up: two-note chime, rising.
  pickup() {
    this._tone(523.25, 0.12, 'sine', 0.12);
    this._tone(783.99, 0.2, 'sine', 0.12, 0.09);
  }

  // The cat meows: a short rising-then-falling purr-tone.
  meow() {
    this._tone(520, 0.28, 'sine', 0.1, 0, 780);
    this._tone(660, 0.18, 'sine', 0.07, 0.05, 520);
  }

  // Winding the clock: ratchet ticks, then a Westminster-ish chime.
  chime() {
    for (let i = 0; i < 5; i++) this._tone(1200 + i * 120, 0.05, 'square', 0.04, i * 0.07);
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => this._tone(f, 0.5, 'sine', 0.11, 0.4 + i * 0.28));
    this._tone(1046.5, 0.9, 'sine', 0.08, 0.4 + 4 * 0.28);
  }

  // Chest opening: low creak up, then a bright unlock.
  unlock() {
    this._tone(180, 0.4, 'sawtooth', 0.05, 0, 320);
    this._tone(392, 0.15, 'triangle', 0.1, 0.35);
    this._tone(587.33, 0.3, 'triangle', 0.1, 0.5);
  }

  // Winning fanfare: a rising arpeggio.
  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => this._tone(f, 0.55, 'triangle', 0.11, i * 0.13));
    this._tone(261.63, 1.2, 'sine', 0.07, 0.65);
  }
}
