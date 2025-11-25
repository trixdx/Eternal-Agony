

export class AudioService {
  private audio: HTMLAudioElement;
  private currentFileUrl: string | null = null;
  private volume: number = 0.5;
  
  // SFX Context
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;

  constructor() {
    this.audio = new Audio();
    this.audio.loop = true;
    this.audio.volume = this.volume;
  }

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  /**
   * Play a user-uploaded file (mp3/wav)
   */
  public playUserFile(file: File) {
    if (this.currentFileUrl) {
      URL.revokeObjectURL(this.currentFileUrl);
    }
    try {
      this.currentFileUrl = URL.createObjectURL(file);
      this.audio.src = this.currentFileUrl;
      this.audio.load();
      this.audio.play().catch(e => console.warn("Audio blocked:", e));
    } catch (err) {
      console.error("Failed to load audio:", err);
    }
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    this.audio.volume = this.volume;
  }

  public getVolume(): number {
    return this.volume;
  }

  public stop() {
    this.audio.pause();
    this.audio.currentTime = 0;
  }

  public startDrone() {
     // No-op
  }

  // --- SYNTHESIZED SFX ---

  /**
   * Hover Sound: Low frequency resonant hum (Space Drone)
   */
  public playHoverSound() {
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Deep Triangle Wave
    osc.type = 'triangle';
    // Start low, slight pitch bend up
    osc.frequency.setValueAtTime(55, t); 
    osc.frequency.linearRampToValueAtTime(65, t + 0.3);

    // Slow swell
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(this.volume * 0.15, t + 0.1); 
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.4);
  }

  /**
   * Click/Confirm Sound: Deep Cinematic Impact / Heartbeat
   */
  public playClickSound() {
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    
    // Sub-bass Kick
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    // Rapid drop from 100Hz to 20Hz
    osc.frequency.setValueAtTime(100, t);
    osc.frequency.exponentialRampToValueAtTime(20, t + 0.4);

    // Sharp attack, heavy body
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(this.volume * 0.8, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.5);

    // Subtle Low Grit (Sawtooth)
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(40, t);
    osc2.frequency.exponentialRampToValueAtTime(10, t + 0.2);
    gain2.gain.setValueAtTime(this.volume * 0.1, t);
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    
    // Lowpass filter for the grit
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 150;
    
    osc2.connect(filter);
    filter.connect(gain2);
    gain2.connect(this.sfxGain);
    
    osc2.start(t);
    osc2.stop(t + 0.2);
  }

  /**
   * Typewriter: Dull, low-tech clicks
   */
  public playTypewriterSound() {
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Sawtooth for a bit of mechanical texture, but low freq
    const freq = 80 + Math.random() * 40; // 80Hz - 120Hz
    osc.type = 'triangle'; 
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(this.volume * 0.2, t); 
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05); // Very short

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.05);
  }

  /**
   * Next Dialogue: Low breath / Swoosh
   */
  public playNextSound() {
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;
    
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(80, t);
    osc.frequency.linearRampToValueAtTime(40, t + 0.3);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(this.volume * 0.3, t + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.4);
  }
}

export const audioService = new AudioService();