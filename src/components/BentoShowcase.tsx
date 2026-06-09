import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Activity, Music, Compass, Sliders, Cpu } from 'lucide-react';
import { audioSynth } from '../utils/audio';

interface BentoItemProps {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  colSpan: string;
  rowSpan: string;
  extraContent?: React.ReactNode;
  pitch: number;
}

function BentoCard({ title, subtitle, description, icon, colSpan, rowSpan, extraContent, pitch }: BentoItemProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Limit displacement to keep it subtle and elegant
    setCoords({ x: x * 0.12, y: y * 0.12 });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleClick = () => {
    audioSynth.playTick(pitch);
  };

  return (
    <motion.div
      className={`relative ${colSpan} ${rowSpan} bg-gray-950/45 backdrop-blur-md border border-gray-800/60 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-colors duration-500 cursor-pointer flex flex-col justify-between p-6 group`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      onClick={handleClick}
      style={{
        transform: `perspective(800px) rotateX(${-coords.y * 1.5}deg) rotateY(${coords.x * 1.5}deg)`,
        transition: isHovered ? 'none' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      id={`bento-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {/* Laser radial follow shine effect */}
      {isHovered && (
        <span
          className="absolute inset-x-0 inset-y-0 pointer-events-none opacity-20 bg-gradient-to-tr from-cyan-500/20 via-transparent to-violet-500/20"
          style={{
            transform: `translate(${coords.x * 2}px, ${coords.y * 2}px)`,
          }}
        />
      )}

      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="p-2.5 rounded-lg bg-gray-900 border border-gray-800 group-hover:bg-cyan-950/20 group-hover:border-cyan-500/30 transition-all duration-300">
            {icon}
          </span>
          <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase group-hover:text-cyan-400/80 transition-colors duration-300">
            {subtitle}
          </span>
        </div>

        <h3 className="text-lg font-sans font-medium text-white tracking-tight leading-snug group-hover:text-cyan-100 transition-colors duration-300">
          {title}
        </h3>
        <p className="mt-2 text-xs text-gray-400 font-sans leading-relaxed">
          {description}
        </p>
      </div>

      {extraContent && (
        <div className="mt-4 pt-4 border-t border-gray-900">
          {extraContent}
        </div>
      )}
    </motion.div>
  );
}

export default function BentoShowcase() {
  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="py-24 relative overflow-hidden" id="capabilities-bento-section">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] font-mono text-cyan-400 tracking-[0.2em] uppercase mb-2 block">
              Core Core Capabilities
            </span>
            <h2 className="text-3xl font-sans font-medium text-white tracking-tight max-w-lg leading-tight">
              A high-precision engine crafted for tactile digital arts
            </h2>
          </div>
          <p className="text-xs text-gray-400 font-sans max-w-sm leading-relaxed md:mb-1">
            Combining fluid kinetic physics simulations with intelligent API services, shaping sensory digital boundaries in real time.
          </p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-6 gap-4"
          id="bento-grid"
        >
          
          {/* Card 1: Kinetic Simulation */}
          <BentoCard
            title="Kinetic Canvas Engine"
            subtitle="Physics"
            description="High-fidelity 2D physics stage rendering vector node networks. Dynamically shifts between custom constellations, gravity black-holes, and swirling vortex models."
            icon={<Activity className="w-5 h-5 text-cyan-400" />}
            colSpan="md:col-span-4"
            rowSpan="row-span-1"
            pitch={600}
            extraContent={
              <div className="flex items-center gap-6 text-[10px] font-mono text-gray-500">
                <span className="flex items-center gap-1.5 text-cyan-400/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  HTML5 Canvas Context
                </span>
                <span>Delta Timestepped</span>
                <span>Friction Enabled</span>
              </div>
            }
          />

          {/* Card 2: Programmatic Audio Synth */}
          <BentoCard
            title="Programmable Audio"
            subtitle="Web Audio Synth"
            description="Local programmatic multi-wave oscillators synthesizing warm detuned pads and mechanical droplet click-ticks adjusted to kinetic speed constraints."
            icon={<Music className="w-5 h-5 text-fuchsia-400" />}
            colSpan="md:col-span-2"
            rowSpan="row-span-1"
            pitch={700}
            extraContent={
              <div className="flex items-center gap-4 text-[10px] font-mono text-gray-400">
                <span className="p-1 px-1.5 rounded bg-gray-900 border border-gray-800 text-[9px] text-fuchsia-400 font-medium">Biquad Filter LFO</span>
                <span>Active Link</span>
              </div>
            }
          />

          {/* Card 3: Deep Custom Parameters */}
          <BentoCard
            title="Sovereign Control Node"
            subtitle="Custom Lab"
            description="Fine-tune colors, speeds, connecting constraints, and densities. Tap to launch fluid shockwaves or generate high-gravity gravity hubs."
            icon={<Sliders className="w-5 h-5 text-amber-400" />}
            colSpan="md:col-span-2"
            rowSpan="row-span-1"
            pitch={500}
            extraContent={
              <div className="flex gap-1.5 h-4 items-end">
                {[0.6, 0.3, 0.9, 0.5, 0.8, 0.4, 0.7, 0.2].map((val, idx) => (
                  <span 
                    key={idx} 
                    className="w-1.5 bg-amber-500/30 rounded-t group-hover:bg-amber-400/80 transition-colors duration-300"
                    style={{ height: `${val * 100}%` }}
                  />
                ))}
              </div>
            }
          />

          {/* Card 4: Gemini Space Presets */}
          <BentoCard
            title="Aether GenAI Muse"
            subtitle="Server-Side Gemini"
            description="Expose raw cognitive prompts to deep intelligence. Translates phrases like 'rain in Tokyo' or 'supernova burst' into custom vector arrays."
            icon={<Sparkles className="w-5 h-5 text-violet-400" />}
            colSpan="md:col-span-4"
            rowSpan="row-span-1"
            pitch={900}
            extraContent={
              <div className="flex items-center gap-3.5 text-[10px] font-mono text-gray-500">
                <span className="flex items-center gap-1.5 text-violet-400/80">
                  <Cpu className="w-3.5 h-3.5" />
                  Gemini API Server-Side
                </span>
                <span>Strict JSON Parsing</span>
              </div>
            }
          />

        </motion.div>
      </div>
    </section>
  );
}
