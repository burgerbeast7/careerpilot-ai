import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Volume2, Sparkles, ArrowRight, Bot
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const InterviewScene: React.FC = () => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  return (
    <section
      id="simulator"
      className="relative min-h-screen flex items-center justify-center py-24 px-4 sm:px-6 border-t border-white/5 bg-black/60 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-ibm-purple/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Scene Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono text-emerald-400">
            <Bot className="w-3.5 h-3.5" />
            <span>SCENE V • THE NEURAL SIMULATOR</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            High-Stakes AI Mock Chamber.
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            Experience realistic technical and behavioral interviews calibrated against real Google, IBM, and Stripe hiring rubrics with live STAR framework grading.
          </p>
        </div>

        {/* Mock Chamber Experience */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Interview Terminal */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-5">
              
              {/* Header HUD */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs font-mono text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-white font-bold">SESSION #9482: SYSTEM DESIGN MOCK</span>
                </div>
                <span className="text-ibm-cyan">AI PROCTOR: WATSONX ORCHESTRATOR</span>
              </div>

              {/* Holographic AI Question Bubble */}
              <div className="p-4 rounded-xl bg-black/80 border border-ibm-blue/30 space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-ibm-cyan">
                    <Bot className="w-4 h-4" />
                    <span>AI Interview Proctor (Voice & Code Synthesizer)</span>
                  </div>

                  {/* Simulated Waveform Button */}
                  <button
                    onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300 hover:text-white"
                  >
                    <Volume2 className={`w-3 h-3 ${isPlayingAudio ? 'text-ibm-cyan animate-pulse' : ''}`} />
                    <span>{isPlayingAudio ? 'Speaking...' : 'Play Prompt Audio'}</span>
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-white font-medium leading-relaxed">
                  &ldquo;How would you design a distributed cache invalidation strategy for high-concurrency microservices during sudden traffic spikes, avoiding stampeding herd problems?&rdquo;
                </p>

                {/* Animated Audio Waveform Bars */}
                {isPlayingAudio && (
                  <div className="flex items-center gap-1 h-4 pt-1">
                    {[12, 24, 16, 32, 20, 8, 28, 14, 30, 22, 10, 26].map((h, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [4, h, 4] }}
                        transition={{ repeat: Infinity, duration: 0.6 + (i % 4) * 0.15 }}
                        className="w-1 bg-ibm-cyan rounded-full"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* User Live Answer Stream */}
              <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                  <span>Candidate Response (Speech-to-Text):</span>
                  <span className="text-emerald-400 font-mono">148 Words • 48s</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed font-mono">
                  &ldquo;I would adopt a <span className="text-ibm-cyan font-bold">Cache-Aside with Redis Pub/Sub</span> model combined with mutex locking. When a cache miss occurs, only one worker thread acquires the lock to compute the DB query, while subsequent requests wait on a backoff retry. For invalidation, we emit event streams to propagate evictions immediately across cluster nodes.&rdquo;
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Live STAR Rubric Radar & Scoring Telemetry */}
          <div className="lg:col-span-5 flex flex-col space-y-5">
            
            <div className="glass-card rounded-2xl border-white/10 p-6 shadow-glass space-y-4">
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">
                    EVALUATION RUBRIC
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">STAR Framework Score</h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-extrabold text-emerald-400 font-mono">94<span className="text-xs text-gray-400">/100</span></div>
                  <span className="text-[9px] text-gray-400 font-mono">EXECUTIVE PASS</span>
                </div>
              </div>

              {/* STAR Metric Breakdown Bars */}
              <div className="space-y-2.5 pt-2 font-mono text-xs">
                <div>
                  <div className="flex justify-between text-gray-300 mb-1">
                    <span>Technical Architecture</span>
                    <span className="text-emerald-400">96%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full w-[96%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-gray-300 mb-1">
                    <span>STAR Alignment & Structure</span>
                    <span className="text-ibm-cyan">92%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-ibm-cyan rounded-full w-[92%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-gray-300 mb-1">
                    <span>Communication & Concurrency Logic</span>
                    <span className="text-ibm-purple">90%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-ibm-purple rounded-full w-[90%]" />
                  </div>
                </div>
              </div>

              {/* Instant Coaching Recommendation */}
              <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 text-xs text-gray-300 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-ibm-cyan">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Proctor Feedback:</span>
                </div>
                <p className="text-gray-400 leading-relaxed text-[11px]">
                  &ldquo;Outstanding explanation of mutex locking for herd prevention. Next time, quantify target p99 latency SLA targets (e.g. &lt;10ms) to score maximum senior band points.&rdquo;
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/signup"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-emerald-500 to-ibm-blue text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:scale-[1.02] transition-all"
                >
                  Start Live Mock Interview Simulation
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default InterviewScene;
