import React from 'react';
import { motion } from 'motion/react';
import { Compass, RotateCw, Shield, Star, Zap } from 'lucide-react';
import { SimulationPreset, ColorMode, BehaviorMode } from '../types';
import { audioSynth } from '../utils/audio';

// Predefined premium architectural presets
export const CORE_PRESETS: SimulationPreset[] = [
  {
    id: 'astral-constellation',
    name: 'Astral Nebula',
    description: 'An elegant arrangement of nodes bound by glowing azure connections, floating gracefully across deep space.',
    speed: 0.7,
    gravity: 0,
    connectionRadius: 135,
    particleCount: 115,
    colorMode: 'aurora-borealis',
    behavior: 'constellation',
    pulseRate: 1.2,
  },
  {
    id: 'singularity-well',
    name: 'Singularity Well',
    description: 'A dense gravitational field drawing high-speed nodes toward active dark anchors. Mimics event-horizons.',
    speed: 1.8,
    gravity: 0.35,
    connectionRadius: 85,
    particleCount: 150,
    colorMode: 'nebula-purple',
    behavior: 'gravity-hub',
    pulseRate: 0,
  },
  {
    id: 'matrix-flow',
    name: 'Cybernetic Flow',
    description: 'Trigonometric vector wind streams carrying neon green digital code currents through space.',
    speed: 1.3,
    gravity: -0.15,
    connectionRadius: 50,
    particleCount: 175,
    colorMode: 'cyber-matrix',
    behavior: 'flow-field',
    pulseRate: 1.7,
  },
  {
    id: 'solar-vortex',
    name: 'Solar Vortex',
    description: 'High-energy matter swirling in rapid orbits around active energy sectors, mimicking star ring structures.',
    speed: 2.2,
    gravity: 0,
    connectionRadius: 95,
    particleCount: 130,
    colorMode: 'lava-glow',
    behavior: 'vortex',
    pulseRate: 0.5,
  },
];

interface ProjectShowcaseProps {
  activePresetId: string;
  onSelectPreset: (preset: SimulationPreset) => void;
}

export default function ProjectShowcase({ activePresetId, onSelectPreset }: ProjectShowcaseProps) {
  
  const handleSelect = (preset: SimulationPreset) => {
    // Elegant sweeping tone transition
    audioSynth.playSweep(250, 750, 0.45);
    onSelectPreset(preset);
  };

  const getColorThemeClasses = (mode: ColorMode) => {
    switch (mode) {
      case 'aurora-borealis':
        return 'text-cyan-400 bg-cyan-950/20 border-cyan-500/30';
      case 'nebula-purple':
        return 'text-purple-400 bg-purple-950/20 border-purple-500/30';
      case 'cyber-matrix':
        return 'text-emerald-400 bg-emerald-950/20 border-emerald-500/30';
      case 'lava-glow':
        return 'text-rose-400 bg-rose-950/20 border-rose-500/30';
      default:
        return 'text-blue-400 bg-blue-950/20 border-blue-500/30';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="py-24 relative" id="presets-gallery-section">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Navigation Indicator & Header */}
        <div className="mb-14">
          <span className="text-[10px] font-mono text-fuchsia-400 tracking-[0.2em] uppercase mb-2 block">
            Integrated Presets
          </span>
          <h2 className="text-3xl font-sans font-medium text-white tracking-tight leading-tight">
            Explore curated physical dimensions
          </h2>
          <p className="mt-2 text-xs text-gray-400 max-w-md font-sans">
            Click any dimension container below to recalibrate the background cosmic particle engine instantly.
          </p>
        </div>

        {/* Curator Cards Layout with staggered lists */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          id="presets-grid"
        >
          {CORE_PRESETS.map((preset) => {
            const isActive = preset.id === activePresetId;
            const themeClasses = getColorThemeClasses(preset.colorMode);

            return (
              <motion.div
                key={preset.id}
                variants={cardVariants}
                onClick={() => handleSelect(preset)}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`relative flex flex-col justify-between p-6 bg-gray-950/35 backdrop-blur-md rounded-2xl border cursor-pointer group transition-all duration-300 ${
                  isActive 
                    ? 'border-cyan-500/60 shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)] bg-gray-950/50' 
                    : 'border-gray-800/60 hover:border-gray-700'
                }`}
                id={`preset-card-${preset.id}`}
              >
                {/* Active Glowing Dot */}
                {isActive && (
                  <span className="absolute top-4 right-4 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                )}

                <div>
                  {/* Icon/Metadata badge */}
                  <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-[9px] font-mono border ${themeClasses} uppercase mb-5`}>
                    <Compass className="w-3 h-3" />
                    {preset.behavior.replace('-', ' ')}
                  </div>

                  <h3 className="text-lg font-sans font-medium text-white leading-snug group-hover:text-cyan-200 transition-colors duration-300">
                    {preset.name}
                  </h3>
                  <p className="mt-3 text-xs text-gray-400/90 font-sans leading-relaxed">
                    {preset.description}
                  </p>
                </div>

                {/* Technical Metric Rings list */}
                <div className="mt-8 pt-4 border-t border-gray-950 flex flex-col gap-2.5">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-gray-500">EXCITATION RATE</span>
                    <span className={isActive ? 'text-cyan-400 font-medium' : 'text-gray-400'}>
                      {(preset.speed * 100).toFixed(0)}%
                    </span>
                  </div>
                  {/* Visual speed bar indicator */}
                  <div className="w-full bg-gray-900 h-1 rounded overflow-hidden">
                    <div 
                      className={`h-full rounded transition-all duration-500 ${
                        isActive ? 'bg-cyan-500' : 'bg-gray-700'
                      }`}
                      style={{ width: `${(preset.speed / 3.0) * 100}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-gray-500">ANCHOR RADIUS</span>
                    <span className={isActive ? 'text-cyan-400 font-medium' : 'text-gray-400'}>
                      {preset.connectionRadius}px
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
