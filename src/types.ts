export type ColorMode =
  | 'neon-cyan'
  | 'sunset-orange'
  | 'forest-green'
  | 'nebula-purple'
  | 'cyber-matrix'
  | 'lava-glow'
  | 'aurora-borealis'
  | 'gold-sand';

export type BehaviorMode =
  | 'constellation'
  | 'vortex'
  | 'flow-field'
  | 'gravity-hub';

export interface SimulationPreset {
  id: string;
  name: string;
  description: string;
  speed: number;        // 0.1 to 3.0
  gravity: number;      // -1.0 to 1.0 (pull pull / repel rep)
  connectionRadius: number; // 20 to 200
  particleCount: number;    // 20 to 250
  colorMode: ColorMode;
  behavior: BehaviorMode;
  pulseRate: number;    // 0.0 to 2.0 (conceptual oscillator)
  isUserGenerated?: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  alpha: number;
  angle?: number;      // Used for vortex or wave math
  speedFactor?: number; // Speed offset
}

export interface AudioNote {
  frequency: number;
  type: OscillatorType;
  duration: number;
}
