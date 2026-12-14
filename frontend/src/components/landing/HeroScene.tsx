import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Play, Sparkles, Cpu, Zap, 
  CheckCircle2
} from 'lucide-react';

const PREVIEW_ROLES = [
  {
    role: 'AI Systems Engineer',
    company: 'IBM watsonx Labs',
    matchScore: 98,
    primaryAgent: 'Neural Architect',
    skills: ['LangChain', 'PyTorch', 'Vector DBs', 'Kubernetes'],
    latency: '84ms',
  },
  {
    role: 'Distributed Systems Lead',
    company: 'Stripe Infrastructure',
    matchScore: 95,
    primaryAgent: 'System Diagnostic',
    skills: ['Go', 'Raft Consensus', 'gRPC', 'PostgreSQL'],
    latency: '62ms',
  },
  {
    role: 'Full-Stack Cloud Architect',
    company: 'Google Cloud Platform',
    matchScore: 96,
    primaryAgent: 'Placement Strategist',
    skills: ['React 19', 'TypeScript', 'GCP Vertex', 'Terraform'],
    latency: '78ms',
  }
];

export const HeroScene: React.FC = () => {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const currentRole = PREVIEW_ROLES[selectedRoleIdx];

  return (
    <section
      id="genesis"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Cinematic Ambient Radial Flare */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[500px] bg-gradient-to-b from-ibm-blue/20 via-ibm-purple/15 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-ibm-cyan/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Storytelling & Hero Statement */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
        >
          {/* Version / Release HUD Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ibm-cyan/30 bg-ibm-cyan/5 text-[11px] font-mono text-ibm-cyan tracking-wide backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.15)]">
            <span className="w-2 h-2 rounded-full bg-ibm-cyan animate-ping" />
            <Zap className="w-3.5 h-3.5" />
            <span>AUTONOMOUS MULTI-AGENT FRAMEWORK v2.0</span>
          </div>

          {/* Main Cinematic Title */}
          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
            The Next Epoch of{' '}
            <span className="block bg-gradient-to-r from-white via-ibm-cyan to-ibm-purple bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(0,240,255,0.35)]">
              Career Intelligence.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-300/90 max-w-xl font-light leading-relaxed">
            Cooperating AI agents parse your code, optimize ATS precision to 98%, forge personalized 12-week roadmaps, and conduct adaptive mock interview simulations with real-time feedback.
          </p>

          {/* Primary Cinematic Action Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 w-full sm:w-auto">
            <Link
              to="/signup"
              className="relative group overflow-hidden flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-ibm-blue via-ibm-purple to-ibm-cyan text-white shadow-[0_0_30px_rgba(138,63,252,0.5)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(0,240,255,0.6)]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Enter Mission Control</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/25 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>

            <a
              href="#scan"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm glass-card text-gray-300 border-white/10 hover:border-ibm-cyan/40 hover:text-white transition-all duration-300"
            >
              <Play className="w-4 h-4 text-ibm-cyan fill-ibm-cyan/20" />
              <span>Experience The System</span>
            </a>
          </div>

          {/* Telemetry Stats Strip */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-white/10 w-full max-w-xl">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
                98.4<span className="text-ibm-cyan text-lg">%</span>
              </div>
              <div className="text-[11px] text-gray-400 font-mono uppercase tracking-wider mt-0.5">
                ATS Accuracy
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
                &lt;120<span className="text-ibm-purple text-lg">ms</span>
              </div>
              <div className="text-[11px] text-gray-400 font-mono uppercase tracking-wider mt-0.5">
                Inference Speed
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
                8<span className="text-emerald-400 text-lg">+</span>
              </div>
              <div className="text-[11px] text-gray-400 font-mono uppercase tracking-wider mt-0.5">
                Active Agents
              </div>
            </div>

            <div className="hidden sm:block">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
                10<span className="text-amber-400 text-lg">x</span>
              </div>
              <div className="text-[11px] text-gray-400 font-mono uppercase tracking-wider mt-0.5">
                Placement Velocity
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Neural Reactor & Live Agent Telemetry */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center justify-center relative"
        >
          {/* Outer Orbital Reactor Visualization */}
          <div className="w-full max-w-[440px] relative glass-card p-6 rounded-2xl border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
            
            {/* Header Telemetry */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-ibm-cyan animate-ping" />
                <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                  NEURAL DISPATCH SIMULATOR
                </span>
              </div>
              <span className="text-[10px] text-ibm-cyan bg-ibm-cyan/10 px-2 py-0.5 rounded border border-ibm-cyan/20">
                LATENCY: {currentRole.latency}
              </span>
            </div>

            {/* Interactive Target Role Switcher */}
            <div className="mb-4">
              <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block mb-2">
                Select Simulation Target:
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {PREVIEW_ROLES.map((r, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedRoleIdx(idx)}
                    className={`text-[10px] py-1.5 px-2 rounded-lg font-medium transition-all text-center truncate ${
                      selectedRoleIdx === idx
                        ? 'bg-gradient-to-r from-ibm-blue to-ibm-purple text-white shadow-glow-blue border border-white/20'
                        : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
                    }`}
                  >
                    {r.role.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Simulation Preview Panel */}
            <div className="relative bg-black/80 rounded-xl p-4 border border-white/10 mb-4 overflow-hidden">
              {/* Rotating Orbital Background Rings */}
              <div className="absolute -right-12 -bottom-12 w-44 h-44 rounded-full border border-dashed border-ibm-blue/20 animate-orbital pointer-events-none" />
              <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full border border-ibm-cyan/20 animate-orbital-reverse pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs text-gray-400 font-mono">{currentRole.company}</span>
                    <h3 className="text-base font-bold text-white tracking-wide">{currentRole.role}</h3>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xl font-extrabold text-ibm-cyan font-mono">{currentRole.matchScore}%</span>
                    <span className="text-[9px] text-gray-400 font-mono">MATCH INDEX</span>
                  </div>
                </div>

                {/* Skill Synergy Badges */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {currentRole.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-300 font-mono"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Orchestrator Dispatch Status */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
                  <div className="flex items-center gap-1.5 text-ibm-purple">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>Agent: {currentRole.primaryAgent}</span>
                  </div>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Synthesized
                  </span>
                </div>
              </div>
            </div>

            {/* Terminal Pipeline Feed */}
            <div className="p-3 bg-black/90 rounded-lg border border-white/10 font-mono text-[10px] text-gray-400 flex flex-col space-y-1">
              <div className="flex items-center justify-between text-gray-500">
                <span>// Real-time Event Pipeline</span>
                <span className="text-ibm-cyan">LIVE SSE</span>
              </div>
              <div className="text-ibm-cyan/90 truncate">
                &gt; orchestrator.dispatch(target_profile="{currentRole.role}")
              </div>
              <div className="text-emerald-400 truncate">
                &gt; pipeline.stream(response_chunk) [OK 200]
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroScene;
