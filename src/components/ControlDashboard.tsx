import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, Sparkles, Wand2, RefreshCw, Zap, Brain, HelpCircle, AlertCircle } from 'lucide-react';
import { ColorMode, BehaviorMode, SimulationPreset } from '../types';
import { audioSynth } from '../utils/audio';

interface ControlDashboardProps {
  currentPreset: SimulationPreset;
  onUpdatePreset: (updated: Partial<SimulationPreset>) => void;
  onLaunchFlare: () => void;
  onRandomise: () => void;
}

export default function ControlDashboard({
  currentPreset,
  onUpdatePreset,
  onLaunchFlare,
  onRandomise,
}: ControlDashboardProps) {
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiVibeText, setAiVibeText] = useState<string | null>(null);

  // Behavior options
  const behaviors: { value: BehaviorMode; label: string; desc: string }[] = [
    { value: 'constellation', label: 'Constellation', desc: 'Linear bounce with connections' },
    { value: 'vortex', label: 'Vortex Spine', desc: 'Swirling orbital planetary field' },
    { value: 'flow-field', label: 'Flow Grid', desc: 'Vector wind trigonometry' },
    { value: 'gravity-hub', label: 'Gravity Anchors', desc: 'Follow cursor & click points' },
  ];

  // Color options
  const colorModes: { value: ColorMode; label: string; colors: string[] }[] = [
    { value: 'aurora-borealis', label: 'Aurora', colors: ['#06b6d4', '#8b5cf6'] },
    { value: 'nebula-purple', label: 'Nebula', colors: ['#a855f7', '#ec4899'] },
    { value: 'neon-cyan', label: 'Cyan Core', colors: ['#00f0ff', '#3b82f6'] },
    { value: 'cyber-matrix', label: 'Matrix', colors: ['#10b981', '#059669'] },
    { value: 'sunset-orange', label: 'Sunset', colors: ['#f97316', '#ec4899'] },
    { value: 'lava-glow', label: 'Lava', colors: ['#ef4444', '#f97316'] },
    { value: 'gold-sand', label: 'Solar Gold', colors: ['#eab308', '#ca8a04'] },
  ];

  const handleSliderChange = (field: keyof SimulationPreset, val: number) => {
    audioSynth.playTick(500 + val * 50);
    onUpdatePreset({ [field]: val });
    if (field === 'speed') {
      audioSynth.updateDroneBySpeed(val);
    }
  };

  const handleBehaviorChange = (val: BehaviorMode) => {
    audioSynth.playSweep(300, 600, 0.2);
    onUpdatePreset({ behavior: val });
  };

  const handleColorChange = (val: ColorMode) => {
    audioSynth.playTick(750);
    onUpdatePreset({ colorMode: val });
  };

  // Connect to our Server-Side Gemini API
  const handleAiGeneration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    setIsAiLoading(true);
    setAiError(null);
    setAiVibeText(null);
    // Deep focus click
    audioSynth.playTick(900);

    try {
      const response = await fetch('/api/generate-preset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      });

      if (!response.ok) {
        throw new Error('Failed to retrieve dimension parameters from Gemini Muse.');
      }

      const data = await response.json();
      
      // Load Gemini generated variables directly into active simulation
      const newPreset: SimulationPreset = {
        id: `ai-${Date.now()}`,
        name: data.name || 'AI Manifestation',
        description: data.vibe || 'A customized dimension shaped by artificial cognitive systems.',
        speed: parseFloat(data.speed) || 1.0,
        gravity: parseFloat(data.gravity) || 0.0,
        connectionRadius: parseInt(data.connectionRadius) || 100,
        particleCount: parseInt(data.particleCount) || 120,
        colorMode: data.colorMode as ColorMode,
        behavior: data.behavior as BehaviorMode,
        pulseRate: parseFloat(data.pulseRate) || 0.5,
        isUserGenerated: true,
      };

      onSelectPresetWithSound(newPreset);
      setAiVibeText(data.vibe);
      setAiPrompt('');
    } catch (err: any) {
      setAiError(err.message || 'Connecting to GenAI failed. Verify credentials in secrets menu.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const onSelectPresetWithSound = (preset: SimulationPreset) => {
    onUpdatePreset(preset);
    audioSynth.playSuccessChime();
  };

  return (
    <section className="py-12 relative" id="sandbox-controls-section">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Physical Parameter Modulators */}
        <div className="lg:col-span-7 bg-gray-950/40 border border-gray-800/80 backdrop-blur-md rounded-2xl p-6 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">Interactive Lab</span>
            </div>
            <h3 className="text-xl font-sans font-medium text-white tracking-tight">Manual Parameter Modulation</h3>
            <p className="text-xs text-gray-400 mt-1">Control gravity metrics, connection margins, particle densities, and colors.</p>
          </div>

          <div className="flex flex-col gap-6">
            
            {/* Speed Modulator */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span className="font-mono text-gray-400">EXCITATION SPEED (SPEED)</span>
                <span className="font-mono text-cyan-400 font-medium">{currentPreset.speed.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="3.0"
                step="0.1"
                value={currentPreset.speed}
                onChange={(e) => handleSliderChange('speed', parseFloat(e.target.value))}
                className="w-full h-1 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Gravity Vector Selector */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span className="font-mono text-gray-400">GRAVITATIONAL ACCELERATION</span>
                <span className="font-mono text-cyan-400 font-medium">
                  {currentPreset.gravity === 0 ? 'ZERO-G' : `${currentPreset.gravity > 0 ? '+' : ''}${currentPreset.gravity.toFixed(2)}G`}
                </span>
              </div>
              <input
                type="range"
                min="-1.0"
                max="1.0"
                step="0.05"
                value={currentPreset.gravity}
                onChange={(e) => handleSliderChange('gravity', parseFloat(e.target.value))}
                className="w-full h-1 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Attraction Bounds */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span className="font-mono text-gray-400">CONNECTION BOUNDS</span>
                <span className="font-mono text-cyan-400 font-medium">{currentPreset.connectionRadius}px</span>
              </div>
              <input
                type="range"
                min="30"
                max="200"
                step="5"
                value={currentPreset.connectionRadius}
                onChange={(e) => handleSliderChange('connectionRadius', parseInt(e.target.value))}
                className="w-full h-1 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Particle Density */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span className="font-mono text-gray-400">PARTICLE NODE DENSITY</span>
                <span className="font-mono text-cyan-400 font-medium">{currentPreset.particleCount}</span>
              </div>
              <input
                type="range"
                min="20"
                max="220"
                step="5"
                value={currentPreset.particleCount}
                onChange={(e) => handleSliderChange('particleCount', parseInt(e.target.value))}
                className="w-full h-1 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Pulsing Breathing Rate */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span className="font-mono text-gray-400">BREATHING OSCILLATOR RATE</span>
                <span className="font-mono text-cyan-400 font-medium">{currentPreset.pulseRate.toFixed(1)}Hz</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="2.0"
                step="0.1"
                value={currentPreset.pulseRate}
                onChange={(e) => handleSliderChange('pulseRate', parseFloat(e.target.value))}
                className="w-full h-1 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

          </div>

          {/* Behavior Switcher */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs text-gray-500">BEHAVIORAL MATHEMATICS</span>
            <div className="grid grid-cols-2 gap-2" id="behavioral-grid">
              {behaviors.map((b) => (
                <button
                  key={b.value}
                  onClick={() => handleBehaviorChange(b.value)}
                  className={`text-left p-3 rounded-xl border text-xs font-sans transition-all duration-200 ${
                    currentPreset.behavior === b.value
                      ? 'bg-cyan-950/20 border-cyan-500/40 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.1)]'
                      : 'bg-gray-900/40 border-gray-900 hover:border-gray-800 text-gray-400'
                  }`}
                  id={`behavior-btn-${b.value}`}
                >
                  <p className="font-medium text-white">{b.label}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{b.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Color Palette Matrix */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs text-gray-500">COLOR SPECTRUM PALETTE</span>
            <div className="flex flex-wrap gap-2" id="color-spectrum">
              {colorModes.map((c) => (
                <button
                  key={c.value}
                  onClick={() => handleColorChange(c.value)}
                  className={`flex items-center gap-2 px-3  py-2 rounded-xl border text-xs transition-all duration-200 ${
                    currentPreset.colorMode === c.value
                      ? 'bg-gray-900 border-cyan-500/50 text-white'
                      : 'bg-gray-900/30 border-gray-900 text-gray-400 hover:border-gray-800'
                  }`}
                  id={`color-btn-${c.value}`}
                >
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.colors[0] }} />
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.colors[1] }} />
                  </div>
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Triggers */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-900">
            <button
              onClick={onLaunchFlare}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-sans font-medium text-xs bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg transition-all duration-300"
              id="solar-flare-trigger"
            >
              <Zap className="w-4 h-4 fill-white text-white" />
              TRIGGER SHOCKWAVE
            </button>
            <button
              onClick={onRandomise}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-sans font-medium text-xs bg-gray-900 hover:bg-gray-850 border border-gray-800 text-gray-200 transition-all duration-300"
              id="randomise-preset-trigger"
            >
              <RefreshCw className="w-4 h-4 text-gray-400" />
              RANDOMIZE PARAMETERS
            </button>
          </div>

        </div>

        {/* Right Side: AI Cosmic GenAI Preset Maker */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          <div className="bg-gradient-to-br from-violet-950/20 to-fuchsia-950/20 border border-violet-850/40 backdrop-blur-md rounded-2xl p-6 flex flex-col justify-between h-full relative overflow-hidden">
            
            {/* Background elements */}
            <span className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-4 h-4 text-violet-400" />
                <span className="text-[10px] font-mono tracking-widest text-violet-400 uppercase">GenAI AI Preset Muse</span>
              </div>
              <h3 className="text-xl font-sans font-medium text-white tracking-tight">AI Dimension Construct</h3>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                Prompt our server-connected model to design an animated state mapping mathematical coefficients to your specific vibe.
              </p>

              {/* Form Prompt */}
              <form onSubmit={handleAiGeneration} className="mt-6 flex flex-col gap-3">
                <div className="relative">
                  <textarea
                    rows={3}
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="Describe a mood: e.g., 'a quiet bioluminescent cave in the deep ocean', 'a supernova star fracturing into stardust'..."
                    className="w-full bg-gray-900/60 border border-gray-800/80 rounded-xl px-4 py-3 placeholder-gray-500 text-xs text-white focus:outline-none focus:border-violet-500/50 resize-none font-sans"
                    id="ai-prompt-input"
                  />
                  <div className="absolute right-3 bottom-3 flex items-center text-[10px] text-gray-600 font-mono">
                    GEMINI-3.5-FLASH
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isAiLoading || !aiPrompt.trim()}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-950/40 disabled:text-gray-500 font-sans font-medium text-xs text-white rounded-xl shadow-lg transition-all duration-300"
                  id="ai-generate-submit-btn"
                >
                  {isAiLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      CALIBRATING GRAVITY COEFFICIENTS...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-white" />
                      CONSTRUCT THE DIMENSION
                    </>
                  )}
                </button>
              </form>

              {/* Error block */}
              {aiError && (
                <div className="mt-4 p-3 bg-red-950/30 border border-red-900/30 rounded-xl flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-red-200/90 font-mono leading-normal">{aiError}</p>
                </div>
              )}
            </div>

            {/* Universe Vibe Display block */}
            <div className="mt-8">
              <AnimatePresence mode="wait">
                {aiVibeText ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-gray-900/50 border border-gray-800/80 p-4 rounded-xl flex flex-col gap-2"
                  >
                    <span className="text-[9px] font-mono text-purple-400">GENERATED DIMENSION VIBE</span>
                    <p className="text-xs text-gray-300 font-sans leading-relaxed italic">
                      "{aiVibeText}"
                    </p>
                  </motion.div>
                ) : (
                  <div className="border border-dashed border-gray-800/60 p-4 rounded-xl flex items-center justify-center text-center py-8">
                    <div className="flex flex-col items-center gap-2 text-gray-600">
                      <HelpCircle className="w-5 h-5 opacity-65" />
                      <p className="text-[10px] font-sans">The canvas awaits neural coordinates.</p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
