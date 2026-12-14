import React, { useState } from 'react';
import { 
  FileText, Scan, CheckCircle2, AlertTriangle, 
  Sparkles, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const ResumeScanScene: React.FC = () => {
  const [isOptimized, setIsOptimized] = useState(true);
  const [activeTab, setActiveTab] = useState<'keywords' | 'structure' | 'impact'>('keywords');

  const atsScore = isOptimized ? 94 : 58;

  return (
    <section
      id="scan"
      className="relative min-h-screen flex items-center justify-center py-24 px-4 sm:px-6 border-t border-white/5 bg-black/40 overflow-hidden"
    >
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-ibm-blue/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-ibm-purple/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Scene Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ibm-blue/30 bg-ibm-blue/10 text-xs font-mono text-ibm-cyan">
            <Scan className="w-3.5 h-3.5" />
            <span>SCENE II • THE NEURAL SCANNER</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Holographic Resume Decomposition.
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            Our multi-agent resume engine dissects raw PDF and Word docs, identifies invisible parser syntax blockers, and aligns keywords directly with Fortune 500 ATS algorithms.
          </p>

          {/* Interactive Mode Toggle */}
          <div className="inline-flex p-1 rounded-xl glass-card border-white/10 mt-2">
            <button
              onClick={() => setIsOptimized(false)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                !isOptimized
                  ? 'bg-red-500/20 text-red-300 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Unoptimized Draft (58%)
            </button>
            <button
              onClick={() => setIsOptimized(true)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                isOptimized
                  ? 'bg-gradient-to-r from-ibm-blue to-ibm-purple text-white shadow-glow-blue border border-ibm-cyan/40'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3 text-ibm-cyan" />
              AI-Optimized Masterpiece (94%)
            </button>
          </div>
        </div>

        {/* Scanner Dual-Viewport Experience */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Holographic Laser Scanning Document */}
          <div className="lg:col-span-6 relative">
            <div className="glass-card rounded-2xl border-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
              
              {/* Document Header HUD */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 text-xs font-mono text-gray-400">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-ibm-cyan" />
                  <span className="text-white font-semibold">kunal_chauhan_resume.pdf</span>
                </div>
                <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  PARSED (100%)
                </span>
              </div>

              {/* Holographic Resume Content Viewport */}
              <div className="relative bg-black/90 rounded-xl p-5 border border-white/5 space-y-4 font-mono text-xs overflow-hidden select-none min-h-[360px]">
                
                {/* Laser Scanning Line Sweep */}
                <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-ibm-cyan to-transparent shadow-[0_0_15px_#00f0ff] animate-laser pointer-events-none z-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-ibm-cyan/5 via-transparent to-transparent pointer-events-none" />

                {/* Simulated Document Text */}
                <div className="border-b border-white/10 pb-3">
                  <div className="text-base font-bold text-white tracking-wider">KUNAL CHAUHAN</div>
                  <div className="text-gray-500 text-[10px] mt-0.5">Software Engineer • Machine Learning • Cloud Architecture</div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-ibm-cyan text-[11px] font-bold uppercase tracking-wider">
                    // Experience & System Impact
                  </div>
                  <p className="text-gray-300 text-[11px] leading-relaxed">
                    Architected high-throughput agentic copilot serving{' '}
                    <span className={isOptimized ? 'text-ibm-cyan bg-ibm-cyan/10 px-1 rounded font-bold' : 'text-gray-400'}>
                      50k+ student requests
                    </span>{' '}
                    with{' '}
                    <span className={isOptimized ? 'text-ibm-purple bg-ibm-purple/10 px-1 rounded font-bold' : 'text-gray-400'}>
                      FastAPI, MongoDB Atlas, and IBM watsonx LLMs
                    </span>
                    . Reduced end-to-end evaluation latency by{' '}
                    <span className={isOptimized ? 'text-emerald-400 bg-emerald-500/10 px-1 rounded font-bold' : 'text-gray-400'}>
                      42%
                    </span>
                    .
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-ibm-cyan text-[11px] font-bold uppercase tracking-wider">
                    // Verified Core Competencies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Python', 'FastAPI', 'React 19', 'TypeScript', 'Docker', 'MongoDB', 'LangChain', 'CI/CD'].map((skill, i) => (
                      <span
                        key={i}
                        className={`px-2 py-0.5 rounded text-[10px] ${
                          isOptimized
                            ? 'bg-ibm-blue/20 text-ibm-cyan border border-ibm-cyan/30'
                            : 'bg-white/5 text-gray-500 border border-white/5'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Red Flag Warning if Unoptimized */}
                {!isOptimized && (
                  <div className="mt-3 p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>Warning: 3 critical formatting anomalies detected in table columns.</span>
                  </div>
                )}

              </div>
            </div>
          </div>

          {/* Right Column: Live Diagnostics & ATS Telemetry */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            
            {/* Score Ring & Overall Metric */}
            <div className="glass-card p-6 rounded-2xl border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">ATS MATCH SYNTHESIS</span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {isOptimized ? 'Executive Tier Pass' : 'At-Risk Screening Alert'}
                </h3>
                <p className="text-xs text-gray-400 mt-1 max-w-sm">
                  {isOptimized
                    ? 'Exceeds standard 85% ATS match benchmarks for Tier-1 Tech Enterprises.'
                    : 'Missing essential quantifiable metrics and modern keyword mappings.'}
                </p>
              </div>

              <div className="flex flex-col items-center justify-center relative flex-shrink-0 ml-4">
                <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center shadow-lg font-mono ${
                  isOptimized 
                    ? 'border-ibm-cyan text-ibm-cyan bg-ibm-cyan/10 shadow-[0_0_20px_rgba(0,240,255,0.3)]' 
                    : 'border-red-400 text-red-400 bg-red-500/10'
                }`}>
                  <span className="text-2xl font-extrabold">{atsScore}</span>
                </div>
                <span className="text-[9px] text-gray-400 font-mono mt-1">OUT OF 100</span>
              </div>
            </div>

            {/* Diagnostics Tabs */}
            <div className="glass-card p-6 rounded-2xl border-white/10 space-y-4">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <button
                  onClick={() => setActiveTab('keywords')}
                  className={`text-xs font-semibold pb-1 border-b-2 transition-all ${
                    activeTab === 'keywords'
                      ? 'border-ibm-cyan text-ibm-cyan'
                      : 'border-transparent text-gray-400 hover:text-white'
                  }`}
                >
                  Keyword Synergy
                </button>
                <button
                  onClick={() => setActiveTab('structure')}
                  className={`text-xs font-semibold pb-1 border-b-2 transition-all ${
                    activeTab === 'structure'
                      ? 'border-ibm-purple text-ibm-purple'
                      : 'border-transparent text-gray-400 hover:text-white'
                  }`}
                >
                  Parser Diagnostics
                </button>
                <button
                  onClick={() => setActiveTab('impact')}
                  className={`text-xs font-semibold pb-1 border-b-2 transition-all ${
                    activeTab === 'impact'
                      ? 'border-emerald-400 text-emerald-400'
                      : 'border-transparent text-gray-400 hover:text-white'
                  }`}
                >
                  Metric Impact
                </button>
              </div>

              {/* Tab Content 1: Keywords */}
              {activeTab === 'keywords' && (
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-gray-300 font-mono">Distributed Microservices</span>
                    <span className="text-emerald-400 font-mono font-bold">100% Match</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-gray-300 font-mono">PyTorch / LLM Fine-Tuning</span>
                    <span className="text-emerald-400 font-mono font-bold">96% Match</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-gray-300 font-mono">Kubernetes Cluster Ops</span>
                    <span className="text-amber-400 font-mono font-bold">88% Match</span>
                  </div>
                </div>
              )}

              {/* Tab Content 2: Structure */}
              {activeTab === 'structure' && (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Single-column linear parsing structure validated</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>UTF-8 clean characters without nested floating tables</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Chronological work history normalized with ISO dates</span>
                  </div>
                </div>
              )}

              {/* Tab Content 3: Impact */}
              {activeTab === 'impact' && (
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                    <span className="font-bold">Metric Verb Velocity:</span> Transformed passive descriptions into active metrics (e.g. &quot;Assisted team with backend&quot; &rarr; &quot;Architected asynchronous pipeline scaling throughput by 42%&quot;).
                  </div>
                </div>
              )}

              {/* CTA Link to feature */}
              <div className="pt-2">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-ibm-cyan hover:text-white transition-colors"
                >
                  Analyze your real resume with AI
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

export default ResumeScanScene;
