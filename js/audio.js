class AudioManager {
  constructor() {
    this.isInitialized = false;
    this.ctx = null;
    this.masterGain = null;
    this.ambientOsc = null;
    this.ambientGain = null;
    this.currentMelody = null;
    
    // Notes mapping
    this.notes = {
      'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23,
      'G4': 392.00, 'A4': 440.00, 'B4': 493.88, 'C5': 523.25,
      'E5': 659.25, 'G5': 783.99
    };
  }

  init() {
    if (this.isInitialized) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
      this.masterGain.gain.value = 0.5;
      this.isInitialized = true;
      this.playAmbient();
    } catch (e) {
      console.warn("Audio context failed to initialize", e);
    }
  }

  playTone(freq, time, duration = 0.5, type = 'sine') {
    if (!this.isInitialized) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.value = freq;
    
    osc.connect(gain);
    gain.connect(this.masterGain);
    
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.3, time + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);
    
    osc.start(time);
    osc.stop(time + duration);
  }

  playMelody(sequence) {
    if (!this.isInitialized) return;
    const startTime = this.ctx.currentTime + 0.1;
    sequence.forEach((note, index) => {
      if (this.notes[note.n]) {
        this.playTone(this.notes[note.n], startTime + note.t, note.d, note.type || 'sine');
      }
    });
  }

  playAmbient() {
    if (!this.isInitialized) return;
    if (this.ambientOsc) return;

    this.ambientOsc = this.ctx.createOscillator();
    this.ambientGain = this.ctx.createGain();
    
    this.ambientOsc.type = 'triangle';
    this.ambientOsc.frequency.value = 110; // A2
    
    // Slow modulation
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.1;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 5;
    lfo.connect(lfoGain);
    lfoGain.connect(this.ambientOsc.frequency);
    
    this.ambientOsc.connect(this.ambientGain);
    this.ambientGain.connect(this.masterGain);
    
    this.ambientGain.gain.value = 0;
    this.ambientGain.gain.linearRampToValueAtTime(0.05, this.ctx.currentTime + 5);
    
    this.ambientOsc.start();
    lfo.start();
  }

  playIntro() {
    this.playMelody([
      {n: 'C4', t: 0, d: 1},
      {n: 'E4', t: 0.5, d: 1},
      {n: 'G4', t: 1.0, d: 1},
      {n: 'C5', t: 1.5, d: 2}
    ]);
  }

  playDoorSound() {
    if (!this.isInitialized) return;
    this.playTone(55, this.ctx.currentTime, 2, 'square'); // Deep boom
    setTimeout(() => {
      this.playTone(880, this.ctx.currentTime, 1, 'sine'); // Shimmer
    }, 500);
  }

  playVictory() {
    this.playMelody([
      {n: 'C4', t: 0, d: 0.5, type: 'triangle'},
      {n: 'E4', t: 0.2, d: 0.5, type: 'triangle'},
      {n: 'G4', t: 0.4, d: 0.5, type: 'triangle'},
      {n: 'C5', t: 0.6, d: 1.5, type: 'triangle'},
      {n: 'E5', t: 0.8, d: 1.5, type: 'triangle'}
    ]);
    
    // Lingering chord that lasts 10 seconds
    if(this.isInitialized) {
      this.playTone(523.25, this.ctx.currentTime + 1.0, 10, 'sine'); // C5
      this.playTone(659.25, this.ctx.currentTime + 1.0, 10, 'sine'); // E5
      this.playTone(783.99, this.ctx.currentTime + 1.0, 10, 'sine'); // G5
    }
  }
  
  playSparkle() {
     this.playTone(880, this.ctx.currentTime, 0.3, 'sine');
     this.playTone(1108.73, this.ctx.currentTime + 0.1, 0.4, 'sine');
  }

  crossfadeTo(track) {
    if (!this.isInitialized) return;
    // Simplified crossfade: play a representative chord for the memory
    const chords = {
      'memory1': [{n:'A4', t:0, d:2}],
      'memory2': [{n:'D4', t:0, d:2}],
      'memory3': [{n:'E4', t:0, d:2}, {n:'G4', t:0.2, d:2}],
      'memory4': [{n:'F4', t:0, d:2}],
      'memory5': [{n:'C4', t:0, d:3}, {n:'E4', t:0, d:3}, {n:'G4', t:0, d:3}],
      'memory6': [{n:'G4', t:0, d:2}, {n:'B4', t:0, d:2}],
      'memory7': [{n:'C5', t:0, d:2}],
      'memory8': [{n:'A4', t:0, d:4}, {n:'C5', t:0.5, d:3.5}, {n:'E5', t:1, d:3}]
    };
    if (chords[track]) {
      this.playMelody(chords[track]);
    }
  }

  stop() {
    if (!this.isInitialized) return;
    if (this.ambientGain) {
      this.ambientGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1);
    }
  }
}
window.AudioManager = new AudioManager();
