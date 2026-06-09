import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [hoveredType, setHoveredType] = useState<'button' | 'canvas' | 'input' | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // High performance hardware-accelerated motion values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Physics spring configurations for smooth lagging follow ring
  const springConfig = { damping: 25, stiffness: 220, mass: 0.6 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Dynamically detect hover elements
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactable = target.closest('button, select, [role="button"], a');
      const input = target.closest('input, textarea');
      const canvas = target.closest('#physics-canvas');

      if (interactable) {
        setHoveredType('button');
      } else if (input) {
        setHoveredType('input');
      } else if (canvas) {
        setHoveredType('canvas');
      } else {
        setHoveredType(null);
      }
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
    };
  }, [isVisible, cursorX, cursorY]);

  // Hide on mobile touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) {
    return null;
  }

  if (!isVisible) return null;

  return (
    <>
      {/* Precision Center Point Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-cyan-400 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: hoveredType === 'button' ? 1.5 : hoveredType === 'input' ? 0.3 : 1,
          backgroundColor: hoveredType === 'button' ? '#a855f7' : '#22d3ee',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />

      {/* Lagging Spring Outer Ring Aura */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-cyan-500/35 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden"
        style={{
          x: springX,
          y: springY,
          width: hoveredType === 'canvas' ? 88 : hoveredType === 'button' ? 48 : hoveredType === 'input' ? 12 : 28,
          height: hoveredType === 'canvas' ? 88 : hoveredType === 'button' ? 48 : hoveredType === 'input' ? 12 : 28,
        }}
        animate={{
          borderColor: hoveredType === 'button' ? 'rgba(168, 85, 247, 0.45)' : hoveredType === 'canvas' ? 'rgba(6, 182, 212, 0.45)' : 'rgba(6, 182, 212, 0.25)',
          backgroundColor: hoveredType === 'canvas' ? 'rgba(6, 182, 212, 0.05)' : 'rgba(0,0,0,0)',
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 25 }}
      >
        {/* Floating Context Label nested in the outer ring */}
        {hoveredType === 'canvas' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[8px] font-mono tracking-widest text-cyan-400 font-bold select-none uppercase"
          >
            DRIVE
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
