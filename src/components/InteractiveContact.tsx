import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Terminal, ShieldAlert, Cpu } from 'lucide-react';
import { audioSynth } from '../utils/audio';

export default function InteractiveContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState('sector-theta');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registryStatus, setRegistryStatus] = useState<'idle' | 'transmitting' | 'registered'>('idle');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleInputChange = () => {
    audioSynth.playTick(700);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    // Start Transmission sequence
    setIsSubmitting(true);
    setRegistryStatus('transmitting');
    setTerminalLogs([]);
    audioSynth.playSweep(150, 450, 0.3);

    // Simulated technical logs for immersive design
    const logs = [
      'Establishing quantum tunnel connection...',
      'Mapping core spatial IP coordinates...',
      `Generating public ledger signature for user: [${name.toUpperCase()}]`,
      'Synchronizing particle entropy vector variables...',
      'Transmitting records to Aether central server...',
      `Registrar confirm: [${email.toLowerCase()}] bound to SECTOR: ${sector.toUpperCase()}`,
      'DIMENSION REGISTRY COMPLETELY STABILIZED.'
    ];

    for (let i = 0; i < logs.length; i++) {
      audioSynth.playTick(500 + i * 80);
      setTerminalLogs((prev) => [...prev, `> ${logs[i]}`]);
      await sleep(400); // realistic staggering
    }

    setRegistryStatus('registered');
    setIsSubmitting(false);
    audioSynth.playSuccessChime();
  };

  return (
    <section className="py-24 relative overflow-hidden" id="registry-contact-section">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 bg-gray-950/30 border border-gray-800/60 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden" id="registry-box">
        
        {/* Subtle decorative glow */}
        <span className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-700/5 rounded-full blur-3xl pointer-events-none" />

        {/* Left Side: Form Details */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">Registry Nodes</span>
            </div>
            <h2 className="text-2xl font-sans font-medium text-white tracking-tight">Become an Aether Catalyst</h2>
            <p className="mt-4 text-xs text-gray-400 font-sans leading-relaxed">
              Register your coordinate signature in our central ledger. Get notifications when new physical simulation parameters, color spectrum frequencies, or AI Muse upgrades are deployed.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-950 text-[10px] font-mono text-gray-500 flex flex-col gap-1">
            <p>CENTRAL SERVER STATUS: ONLINE</p>
            <p>LEDGER SHARD: AETHER_A-399</p>
            <p>60-SEC REFRESH COMPLIANT</p>
          </div>
        </div>

        {/* Right Side: Interactive registry system */}
        <div className="md:col-span-7 bg-gray-950/45 border border-gray-900 rounded-2xl p-6 relative">
          
          <AnimatePresence mode="wait">
            {registryStatus === 'idle' ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleRegister}
                className="flex flex-col gap-4"
                id="registry-form"
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">CATALYST ALIAS</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => { setName(e.target.value); handleInputChange(); }}
                    placeholder="Enter your name"
                    className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 font-sans"
                    id="registry-name-input"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">TRANSMISSION DIRECTORY (EMAIL)</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); handleInputChange(); }}
                    placeholder="name@example.com"
                    className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 font-sans"
                    id="registry-email-input"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">ASSIGNED SECTOR</label>
                  <select
                    value={sector}
                    onChange={(e) => { setSector(e.target.value); handleInputChange(); }}
                    className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 font-sans appearance-none cursor-pointer"
                    id="registry-sector-select"
                  >
                    <option value="sector-theta">Sector Theta (Core Development)</option>
                    <option value="sector-gamma">Sector Gamma (AI Muse Labs)</option>
                    <option value="sector-omega">Sector Omega (Acoustic Synthesizer)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 flex items-center justify-center gap-2.5 py-3.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 font-sans font-medium text-xs text-white rounded-xl shadow-lg transition-all duration-300 group"
                  id="submit-registry-btn"
                >
                  <Send className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  AUTHENTICATE & REGISTER
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="terminal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col h-full min-h-[295px] justify-between font-mono bg-black/60 border border-gray-900 p-4 rounded-xl"
                id="registry-terminal-output"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-gray-900 pb-2 mb-3">
                    <span className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono">
                      <Terminal className="w-3.5 h-3.5" />
                      AETHER CENTRAL DECK LEDGER
                    </span>
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-gray-950 border border-gray-900 text-gray-500">
                      SYS_LOG
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 text-[11px] leading-relaxed text-cyan-300/80">
                    {terminalLogs.map((log, idx) => (
                      <p key={idx}>{log}</p>
                    ))}
                  </div>
                </div>

                {registryStatus === 'registered' && (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mt-6 p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-center flex flex-col gap-2"
                  >
                    <h4 className="text-xs text-cyan-400 font-medium font-mono">LEDGER RECORD LOCKED</h4>
                    <p className="text-[10px] text-gray-300 font-sans leading-normal">
                      Welcome, <span className="text-white font-medium">{name}</span>. Your catalyst hash has been successfully distributed.
                    </p>
                    <button
                      onClick={() => {
                        setName('');
                        setEmail('');
                        setRegistryStatus('idle');
                        audioSynth.playSweep(400, 200, 0.2);
                      }}
                      className="mt-2 mx-auto px-4 py-1.5 rounded-lg border border-cyan-500/30 hover:bg-cyan-950/35 text-[10px] text-cyan-300 transition-all duration-300 font-mono"
                      id="reset-terminal-btn"
                    >
                      REGISTER NEW COORDINATES
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
