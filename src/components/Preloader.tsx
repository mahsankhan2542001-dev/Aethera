import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal } from 'lucide-react';
import { audioSynth } from '../utils/audio';

interface PreloaderProps {
  onComplete: () => void;
  key?: string;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Calibrating orbital canvas context...',
    'Synthesizing sub-bass acoustic waveforms...',
    'Sourcing server-side neural metrics...',
    'Stabilizing 2D constellation vectors...',
    'Readying spatial projection deck...'
  ];

  useEffect(() => {
    // Elegant progression over ~3.5 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        
        // Random incremental hops
        const increment = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(prev + increment, 100);

        // Play subtle sound at incremental intervals if possible
        if (next % 12 === 0) {
          audioSynth.playTick(400 + (next * 4));
        }

        return next;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  // Update loading step labels based on percentage progress
  useEffect(() => {
    const stepIdx = Math.min(
      Math.floor((progress / 100) * steps.length),
      steps.length - 1
    );
    setCurrentStep(stepIdx);

    // When progress hits absolute 100%, perform welcome chime and trigger completion
    if (progress === 100) {
      setTimeout(() => {
        audioSynth.playSuccessChime();
        onComplete();
      }, 700);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 w-full h-full bg-[#030305] z-[9999] flex flex-col items-center justify-center font-sans select-none"
      id="aethera-preloader-screen"
    >
      {/* Background ambient stars glows */}
      <span className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <span className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="w-full max-w-md px-8 flex flex-col items-center text-center">
        {/* Core Rotating Nebula Ring */}
        <div className="relative w-28 h-28 mb-10 flex items-center justify-center">
          {/* Inner pulsating core */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.35, 0.75, 0.35],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 blur-md"
          />

          {/* First swift orbit ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-t border-r border-cyan-500/40 border-l-transparent border-b-transparent"
          />

          {/* Second contra-rotating ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
            className="absolute w-20 h-20 rounded-full border-b border-l border-fuchsia-500/30 border-t-transparent border-r-transparent"
          />

          {/* Core Sparkle */}
          <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse relative z-10" />
        </div>

        {/* Branding */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-lg font-sans font-medium tracking-[0.35em] text-white uppercase mb-2"
        >
          A E T H E R A
        </motion.h2>

        <p className="text-[10px] font-mono tracking-widest text-[#06b6d4] uppercase mb-10">
          COSMOS SIMULATION LABORATORY
        </p>

        {/* Progress Bar Container */}
        <div className="w-full bg-gray-950/60 border border-gray-900 rounded-full h-1.5 overflow-hidden mb-6 relative">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-fuchsia-500 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.1 }}
          />
        </div>

        {/* Detailed Live Status Indicators */}
        <div className="flex flex-col items-center gap-2 w-full">
          <div className="flex justify-between items-center w-full text-[10px] font-mono text-gray-400">
            <span className="flex items-center gap-1.5 text-[9px]">
              <Terminal className="w-3.5 h-3.5 text-cyan-500 animate-pulse" />
              {steps[currentStep]}
            </span>
            <span className="text-cyan-400 font-semibold">{progress}%</span>
          </div>

          <div className="text-[8px] font-mono text-gray-600 mt-2 tracking-wide uppercase">
            AETHER_A-399 • 60HZ COMPLIANT ENGINE
          </div>
        </div>
      </div>
    </motion.div>
  );
}
