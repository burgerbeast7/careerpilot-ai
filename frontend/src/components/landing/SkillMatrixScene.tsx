import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Network, Clock, Sparkles, 
  ArrowRight, BookOpen, Target, Compass
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface SkillNode {
  id: string;
  name: string;
  category: 'mastered' | 'gap' | 'in-progress';
  priority: 'Critical' | 'High' | 'Medium';
  timeEstimate: string;
  resource: string;
  targetRole: string;
}

const SKILL_NODES: SkillNode[] = [
  {
    id: 'k8s',
    name: 'Kubernetes & Helm',
    category: 'gap',
    priority: 'Critical',
    timeEstimate: '2 Weeks • 14 Hours',
    resource: 'Hands-on Production Cluster Deployment on GKE',
    targetRole: 'Cloud Native Engineer',
  },
  {
    id: 'vdb',
    name: 'Vector Embeddings & RAG',
    category: 'gap',
    priority: 'Critical',
    timeEstimate: '1.5 Weeks • 10 Hours',
    resource: 'Architecting Scalable Vector Search with pgvector & Pinecone',
    targetRole: 'AI Systems Architect',
  },
  {
    id: 'fastapi',
    name: 'FastAPI & Async IO',
    category: 'mastered',
    priority: 'High',
    timeEstimate: 'Mastered',
    resource: 'High-Concurrency SSE Streaming & Pydantic Validation',
    targetRole: 'Backend Lead',
  },
  {
    id: 'react19',
    name: 'React 19 & TypeScript',
    category: 'mastered',
    priority: 'High',
    timeEstimate: 'Mastered',
    resource: 'Framer Motion & Modern Agentic UI Components',
    targetRole: 'Full-Stack Lead',
  },
  {
    id: 'kafka',
    name: 'Event-Driven Kafka',
    category: 'in-progress',
    priority: 'High',
    timeEstimate: '1 Week • 8 Hours',
    resource: 'Building Resilient Pub/Sub Microservice Pipelines',
    targetRole: 'Distributed Systems',
  },
  {
    id: 'docker',
    name: 'Docker Containerization',
    category: 'mastered',
    priority: 'Medium',
    timeEstimate: 'Mastered',
    resource: 'Multi-Stage Build Optimization & Security Hardening',
    targetRole: 'DevOps',
  }
];

export const SkillMatrixScene: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILL_NODES[0]);

  return (
    <section
      id="matrix"
      className="relative min-h-screen flex items-center justify-center py-24 px-4 sm:px-6 border-t border-white/5 bg-black/60 overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-ibm-purple/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-ibm-cyan/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Scene Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ibm-purple/30 bg-ibm-purple/10 text-xs font-mono text-ibm-purple">
            <Network className="w-3.5 h-3.5" />
            <span>SCENE III • THE SKILL MATRIX</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Neural Skill Constellation.
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            Discover the exact technical milestones standing between your current portfolio and your dream placement. Click any neural node to inspect time-to-mastery.
          </p>
        </div>

        {/* Matrix Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Skill Constellation Viewport */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative">
              
              {/* Header Telemetry */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-6 text-xs font-mono text-gray-400">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-ibm-cyan" />
                  <span className="text-white font-semibold">SKILL GRAPH: ENTERPRISE AI PROFILE</span>
                </div>
                <span className="text-ibm-cyan">NODES: 6 ACTIVE</span>
              </div>

              {/* Interactive Node Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {SKILL_NODES.map((node) => {
                  const isSelected = selectedSkill.id === node.id;
                  const isMastered = node.category === 'mastered';
                  const isGap = node.category === 'gap';

                  return (
                    <motion.div
                      key={node.id}
                      onClick={() => setSelectedSkill(node)}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className={`cursor-pointer p-4 rounded-xl border transition-all duration-300 relative overflow-hidden ${
                        isSelected
                          ? 'bg-gradient-to-b from-ibm-blue/20 to-ibm-purple/20 border-ibm-cyan shadow-[0_0_20px_rgba(0,240,255,0.25)]'
                          : 'bg-black/50 border-white/10 hover:border-white/20'
                      }`}
                    >
                      {/* Node Status Badge */}
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold uppercase ${
                            isMastered
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : isGap
                              ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {isMastered ? 'Verified' : isGap ? 'Target Gap' : 'In Flight'}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-white tracking-wide">{node.name}</h4>
                      <p className="text-[10px] text-gray-400 font-mono mt-1">{node.timeEstimate}</p>

                      {isSelected && (
                        <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-ibm-cyan animate-ping m-2" />
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Insight Bar */}
              <div className="mt-6 p-3.5 rounded-xl bg-black/70 border border-white/10 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-gray-300">
                  <Sparkles className="w-4 h-4 text-ibm-cyan" />
                  <span>AI Synergy: 3 Critical Gaps bridging candidate to IBM watsonx placement</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Node Deep Dive & Micro-Learning Pathway */}
          <div className="lg:col-span-5 flex flex-col space-y-5">
            
            <div className="glass-card rounded-2xl border-white/10 p-6 shadow-glass relative space-y-4">
              
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-ibm-cyan uppercase tracking-wider block">
                    ACTIVE NODE METRICS
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">{selectedSkill.name}</h3>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-mono font-bold ${
                  selectedSkill.priority === 'Critical'
                    ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                    : 'bg-ibm-blue/10 text-ibm-cyan border border-ibm-blue/20'
                }`}>
                  {selectedSkill.priority} Priority
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs text-gray-300">
                  <Clock className="w-4 h-4 text-ibm-purple flex-shrink-0" />
                  <span><strong>Time to Mastery:</strong> {selectedSkill.timeEstimate}</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-300">
                  <Compass className="w-4 h-4 text-ibm-cyan flex-shrink-0" />
                  <span><strong>Alignment Target:</strong> {selectedSkill.targetRole}</span>
                </div>
              </div>

              {/* Curated Actionable Resource Box */}
              <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>Curated Learning Pathway</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-mono">
                  {selectedSkill.resource}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/signup"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-ibm-purple to-ibm-blue text-white shadow-glow-purple hover:scale-[1.02] transition-all"
                >
                  Generate Your Custom Skill Matrix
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

export default SkillMatrixScene;
