import React from 'react';
import { motion } from 'motion/react';

interface InfiniteMarqueeProps {
  words?: string[];
  direction?: 'left' | 'right';
  speed?: number;
}

export default function InfiniteMarquee({
  words = ['AETHERA CORE', 'GENERATE SIMULATION', 'PHYSICS COEFFICIENTS', 'NEURAL CANVAS', 'SPATIAL SYNTHESIZER', 'GEMINI MODEL MUSE'],
  direction = 'left',
  speed = 18,
}: InfiniteMarqueeProps) {
  const repeatedWords = [...words, ...words, ...words, ...words];

  return (
    <div className="w-full overflow-hidden bg-gray-950/25 border-y border-gray-900/40 py-5 select-none relative" id="infinite-loop-marquee">
      {/* Subtle glowing side shadows */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050508] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050508] to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex whitespace-nowrap gap-10"
        animate={{
          x: direction === 'left' ? [0, -1000] : [-1000, 0],
        }}
        transition={{
          repeat: Infinity,
          repeatType: 'loop',
          duration: speed,
          ease: 'linear',
        }}
      >
        {repeatedWords.map((word, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="text-sm md:text-lg font-display tracking-[0.2em] font-extrabold uppercase text-gray-400 hover:text-cyan-400 transition-colors duration-300">
              {word}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 opacity-60" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
