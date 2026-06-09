// Immersive spatial synthesizer utilizing Native Web Audio API
class CosmicSynthesizer {
  private ctx: AudioContext | null = null;
  private droneOscillators: { osc: OscillatorNode; gain: GainNode }[] = [];
  private droneFilter: BiquadFilterNode | null = null;
  private droneMasterGain: GainNode | null = null;
  private isDronePlaying = false;
  private lfo: OscillatorNode | null = null;

  private initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public enableAudio() {
    this.initContext();
  }

  public playTick(pitch: number = 800) {
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);
      // Fast pitch decay for woodblock or droplet feel
      osc.frequency.exponentialRampToValueAtTime(pitch / 4, this.ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.16);
    } catch (e) {
      // Audio errors caught gracefully if blocked
    }
  }

  public playSweep(from: number = 200, to: number = 600, duration: number = 0.3) {
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(from, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(to, this.ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.03, this.ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  }

  public toggleAmbientDrone(play: boolean) {
    try {
      this.initContext();
      if (!this.ctx) return;

      if (play && !this.isDronePlaying) {
        // Start drone
        this.isDronePlaying = true;
        
        // Setup Filter
        this.droneFilter = this.ctx.createBiquadFilter();
        this.droneFilter.type = 'lowpass';
        this.droneFilter.frequency.setValueAtTime(250, this.ctx.currentTime);
        this.droneFilter.Q.setValueAtTime(3.5, this.ctx.currentTime);

        this.droneMasterGain = this.ctx.createGain();
        this.droneMasterGain.gain.setValueAtTime(0.0, this.ctx.currentTime);
        this.droneMasterGain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 2.0); // Soft fade-in

        // Connect chain: Oscs -> Filter -> MasterGain -> Destination
        this.droneFilter.connect(this.droneMasterGain);
        this.droneMasterGain.connect(this.ctx.destination);

        // Add 3 detuned oscillators for fat lush stereo chorused voice pad
        const baseFrequencies = [55, 110, 165]; // low A notes
        baseFrequencies.forEach((freq, idx) => {
          if (!this.ctx || !this.droneFilter) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
          
          // Detune slightly
          osc.detune.setValueAtTime((idx - 1) * 8, this.ctx.currentTime);

          // Gain levels per sub-oscillator
          gain.gain.setValueAtTime(0.06 / baseFrequencies.length, this.ctx.currentTime);

          osc.connect(gain);
          gain.connect(this.droneFilter);

          osc.start();
          this.droneOscillators.push({ osc, gain });
        });

        // Initialize spatial modulating Filter LFO
        this.lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        this.lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // slow flow cycles
        lfoGain.gain.setValueAtTime(120, this.ctx.currentTime); // mod range

        this.lfo.connect(lfoGain);
        if (this.droneFilter) {
          lfoGain.connect(this.droneFilter.frequency);
        }
        this.lfo.start();

      } else if (!play && this.isDronePlaying) {
        this.isDronePlaying = false;
        
        // Fade out
        const curGain = this.droneMasterGain;
        const curOscs = [...this.droneOscillators];
        const curLfo = this.lfo;

        if (curGain && this.ctx) {
          curGain.gain.linearRampToValueAtTime(0.0, this.ctx.currentTime + 0.8);
        }

        setTimeout(() => {
          try {
            curOscs.forEach(({ osc }) => osc.stop());
            if (curLfo) curLfo.stop();
          } catch (err) {}
        }, 1000);

        this.droneOscillators = [];
        this.droneFilter = null;
        this.droneMasterGain = null;
        this.lfo = null;
      }
    } catch (e) {}
  }

  // Adjust drone parameters to respond dynamically to the universe speed factor
  public updateDroneBySpeed(speed: number) {
    try {
      if (!this.ctx || !this.droneFilter || !this.isDronePlaying) return;
      // Map speed [0.1 - 3.0] to filter frequency [150 - 450]
      const cutoff = 150 + (speed / 3.0) * 300;
      this.droneFilter.frequency.setTargetAtTime(cutoff, this.ctx.currentTime, 0.5);
    } catch (e) {}
  }

  // Soft note alert upon creation/success
  public playSuccessChime() {
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const notes = [440, 554.37, 659.25, 880]; // A major arpeggio
      notes.forEach((pitch, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(pitch, now + idx * 0.08);

        gain.gain.setValueAtTime(0.0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.04, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.4);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.5);
      });
    } catch (e) {}
  }
}

export const audioSynth = new CosmicSynthesizer();
