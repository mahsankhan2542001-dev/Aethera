import React, { useEffect, useRef, useState } from 'react';
import { ColorMode, BehaviorMode, Particle } from '../types';

interface ParticleCanvasProps {
  speed: number;
  gravity: number;
  connectionRadius: number;
  particleCount: number;
  colorMode: ColorMode;
  behavior: BehaviorMode;
  pulseRate: number;
  onCanvasClick?: (x: number, y: number) => void;
}

interface GravityHub {
  x: number;
  y: number;
  life: number; // fades over time
  maxLife: number;
}

export default function ParticleCanvas({
  speed,
  gravity,
  connectionRadius,
  particleCount,
  colorMode,
  behavior,
  pulseRate,
  onCanvasClick,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const hubsRef = useRef<GravityHub[]>([]);
  const mouseRef = useRef<{ x: number | null; y: number | null; rx: number | null; ry: number | null }>({
    x: null,
    y: null,
    rx: null,
    ry: null,
  });

  const [fps, setFps] = useState(60);

  // Resolve visual color hexes based on selected mode
  const getColorsForMode = (mode: ColorMode): string[] => {
    switch (mode) {
      case 'neon-cyan':
        return ['#00f0ff', '#3b82f6', '#1d4ed8'];
      case 'sunset-orange':
        return ['#f97316', '#ec4899', '#9d174d'];
      case 'forest-green':
        return ['#22c55e', '#10b981', '#064e3b'];
      case 'nebula-purple':
        return ['#a855f7', '#ec4899', '#6b21a8'];
      case 'cyber-matrix':
        return ['#10b981', '#059669', '#022c22'];
      case 'lava-glow':
        return ['#ef4444', '#f97316', '#7f1d1d'];
      case 'aurora-borealis':
        return ['#06b6d4', '#8b5cf6', '#4c1d95'];
      case 'gold-sand':
        return ['#eab308', '#ca8a04', '#422006'];
      default:
        return ['#3b82f6', '#8b5cf6', '#1d4ed8'];
    }
  };

  // Setup initial particles
  const initializeParticles = (width: number, height: number, count: number) => {
    const list: Particle[] = [];
    const colors = getColorsForMode(colorMode);

    for (let i = 0; i < count; i++) {
      const baseRadius = Math.random() * 2.5 + 1.2;
      list.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: baseRadius,
        baseRadius,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.35 + 0.4,
        angle: Math.random() * Math.PI * 2,
        speedFactor: Math.random() * 0.4 + 0.8,
      });
    }
    particlesRef.current = list;
  };

  // Handle Resize securely using ResizeObserver as suggested in Responsive guidelines
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        canvas.width = width * window.devicePixelRatio;
        canvas.height = height * window.devicePixelRatio;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        }

        // Re-initialize particles on first render or size update to screen capacity
        if (particlesRef.current.length === 0) {
          initializeParticles(width, height, particleCount);
        }
      }
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, [particleCount]);

  // Handle color mode and particle count changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const colors = getColorsForMode(colorMode);
    
    // Smoothly transition colors of existing particles or match sizes
    if (particlesRef.current.length > 0) {
      particlesRef.current = particlesRef.current.map((p, idx) => {
        if (idx >= particleCount) return p;
        return {
          ...p,
          color: colors[Math.floor(Math.random() * colors.length)],
        };
      });
    }

    if (particlesRef.current.length < particleCount) {
      // Add missing particles
      const list = [...particlesRef.current];
      const countToAdd = particleCount - list.length;
      for (let i = 0; i < countToAdd; i++) {
        const baseRadius = Math.random() * 2.5 + 1.2;
        list.push({
          x: Math.random() * canvas.clientWidth,
          y: Math.random() * canvas.clientHeight,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          radius: baseRadius,
          baseRadius,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.35 + 0.4,
          angle: Math.random() * Math.PI * 2,
          speedFactor: Math.random() * 0.4 + 0.8,
        });
      }
      particlesRef.current = list.slice(0, particleCount);
    } else if (particlesRef.current.length > particleCount) {
      particlesRef.current = particlesRef.current.slice(0, particleCount);
    }
  }, [colorMode, particleCount]);

  // Main high-performance Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let fpsInterval = lastTime;

    const tick = (now: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      // Calculate smooth FPS for diagnostic indicators
      frameCount++;
      if (now - fpsInterval >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - fpsInterval)));
        frameCount = 0;
        fpsInterval = now;
      }

      // Base tick dynamics
      const delta = (now - lastTime) / 16.666; // Normalized timestep
      lastTime = now;

      // Draw dark responsive background overlay
      ctx.fillStyle = 'rgba(10, 10, 15, 0.16)'; // trails path
      ctx.fillRect(0, 0, width, height);

      const colors = getColorsForMode(colorMode);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Update Gravity Hubs
      hubsRef.current = hubsRef.current
        .map((h) => ({ ...h, life: h.life - 1 }))
        .filter((h) => h.life > 0);

      // Render Gravity Hub indicators
      hubsRef.current.forEach((hub) => {
        const ratio = hub.life / hub.maxLife;
        ctx.beginPath();
        const grad = ctx.createRadialGradient(hub.x, hub.y, 2, hub.x, hub.y, 45 * ratio);
        grad.addColorStop(0, `${colors[0]}55`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.arc(hub.x, hub.y, 45 * ratio, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `${colors[0]}aa`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Update & Draw particles
      const particles = particlesRef.current;
      const waveOscillator = Math.sin(now * 0.001 * pulseRate) * 1.5;

      particles.forEach((p) => {
        // Dynamic scaling depending on preset breathing rate
        p.radius = Math.max(0.5, p.baseRadius + (pulseRate > 0 ? waveOscillator * 0.8 : 0));

        // Incorporate gravity simulation vector
        if (gravity !== 0) {
          p.vy += gravity * 0.05 * speed * (p.speedFactor || 1);
        }

        // Apply specialized behaviors
        if (behavior === 'constellation') {
          // Normal floating linear flow
          p.x += p.vx * speed * (p.speedFactor || 1) * delta;
          p.y += p.vy * speed * (p.speedFactor || 1) * delta;

          // Boundary bouncing code
          if (p.x < 0 || p.x > width) {
            p.vx *= -1;
            p.x = p.x < 0 ? 0 : width;
          }
          if (p.y < 0 || p.y > height) {
            p.vy *= -1;
            p.y = p.y < 0 ? 0 : height;
          }

          // Gentle mouse follow/push repulsion
          if (mx !== null && my !== null) {
            const dx = mx - p.x;
            const dy = my - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 120) {
              const force = (120 - dist) / 120;
              p.vx -= (dx / dist) * force * 0.03 * speed;
              p.vy -= (dy / dist) * force * 0.03 * speed;
            }
          }
        } 
        else if (behavior === 'vortex') {
          // Swirling planetary orbital math
          const cx = mx !== null ? mx : width / 2;
          const cy = my !== null ? my : height / 2;

          p.angle = (p.angle || 0) + 0.006 * speed * (p.speedFactor || 1) * delta;
          const distToCenter = Math.hypot(p.x - cx, p.y - cy);
          
          // Constrain distance to spiral loop
          const orbitRadius = Math.max(10, distToCenter + (Math.sin(p.angle * 2) - 0.5) * 0.8);
          p.x = cx + Math.cos(p.angle) * orbitRadius;
          p.y = cy + Math.sin(p.angle) * orbitRadius;
        } 
        else if (behavior === 'flow-field') {
          // Vector wind formulas
          const angle = Math.sin(p.x * 0.008) * Math.cos(p.y * 0.008) * Math.PI * 2;
          p.x += Math.cos(angle) * speed * 1.5 * (p.speedFactor || 1) * delta;
          p.y += Math.sin(angle) * speed * 1.5 * (p.speedFactor || 1) * delta;

          // Seamless edge wrapping
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        } 
        else if (behavior === 'gravity-hub') {
          // Attract to active centers clicked or mouse cursor
          let targetX = mx !== null ? mx : width / 2;
          let targetY = my !== null ? my : height / 2;

          if (hubsRef.current.length > 0) {
            // Find closest active gravity hub anchor
            let closestHub = hubsRef.current[0];
            let minDist = Math.hypot(p.x - closestHub.x, p.y - closestHub.y);
            hubsRef.current.forEach((h) => {
              const d = Math.hypot(p.x - h.x, p.y - h.y);
              if (d < minDist) {
                minDist = d;
                closestHub = h;
              }
            });
            targetX = closestHub.x;
            targetY = closestHub.y;
          }

          const dx = targetX - p.x;
          const dy = targetY - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 5) {
            // Accelerate particles towards the target hub
            p.vx += (dx / dist) * 0.15 * speed;
            p.vy += (dy / dist) * 0.15 * speed;
          }

          // Friction dampening to orbit nicely and not fly away indefinitely
          p.vx *= 0.95;
          p.vy *= 0.95;

          p.x += p.vx * delta;
          p.y += p.vy * delta;

          // Wrap boundaries
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      // Reset global alpha for rendering connector segments
      ctx.globalAlpha = 1.0;

      // Render link connections exclusively in relevant modes to prevent visual noise
      if (behavior === 'constellation' || behavior === 'gravity-hub') {
        ctx.lineWidth = 0.55;
        
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

            if (dist < connectionRadius) {
              const alpha = (1 - dist / connectionRadius) * 0.35;
              ctx.strokeStyle = p1.color;
              ctx.globalAlpha = alpha;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      ctx.globalAlpha = 1.0;
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [speed, gravity, connectionRadius, behavior, colorMode, pulseRate]);

  // Capture Mouse and touches securely
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current.x = e.clientX - rect.left;
    mouseRef.current.y = e.clientY - rect.top;
  };

  const handleMouseLeave = () => {
    mouseRef.current.x = null;
    mouseRef.current.y = null;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect || e.touches.length === 0) return;
    mouseRef.current.x = e.touches[0].clientX - rect.left;
    mouseRef.current.y = e.touches[0].clientY - rect.top;
  };

  const handleTouchEnd = () => {
    mouseRef.current.x = null;
    mouseRef.current.y = null;
  };

  // Click on stage spawns localized shockwaves and anchor gravity wells
  const handleStageClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    if (behavior === 'gravity-hub') {
      // Spawn persistent Gravity Well anchor
      hubsRef.current.push({
        x: clickX,
        y: clickY,
        life: 180, // lasts 180 frames (approx 3 secs)
        maxLife: 180,
      });
    } else {
      // Push particles away as a localized chemical kinetic explosion
      particlesRef.current.forEach((p) => {
        const dx = p.x - clickX;
        const dy = p.y - clickY;
        const dist = Math.hypot(dx, dy);
        if (dist < 150) {
          const pushForce = (150 - dist) * 0.15;
          p.vx += (dx / dist) * pushForce;
          p.vy += (dy / dist) * pushForce;
        }
      });
    }

    // Fire external reporter callback
    if (onCanvasClick) {
      onCanvasClick(clickX, clickY);
    }
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden bg-[#050508]"
      id="simulation-canvas-container"
    >
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleStageClick}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="block cursor-crosshair w-full h-full"
        id="physics-canvas"
      />
      {/* Absolute floating diagnostic stats indicators of high-fidelity apps */}
      <div className="absolute top-4 right-4 pointer-events-none flex flex-row items-center gap-4 text-[10px] text-gray-500 font-mono">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          60Hz COMPLIANT
        </span>
        <span>|</span>
        <span>FPS: {fps}</span>
        <span>|</span>
        <span>NODES: {particleCount}</span>
      </div>
    </div>
  );
}
