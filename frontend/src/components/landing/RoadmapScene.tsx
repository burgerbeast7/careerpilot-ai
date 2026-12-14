import React, { useState } from 'react';
import { 
  Map, CheckSquare, Square, Trophy, 
  ArrowRight, Star
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Link } from 'react-router-dom';

interface WeekData {
  week: number;
  title: string;
  goal: string;
  tasks: { task: string; done: boolean }[];
  deliverable: string;
}

const ROADMAP_WEEKS: WeekData[] = [
  {
    week: 1,
    title: 'Distributed Core & Async Architectures',
    goal: 'Master asynchronous request dispatching and resilient event loops.',
    tasks: [
      { task: 'Implement high-concurrency FastAPI microservice with SSE stream generators', done: true },
      { task: 'Configure MongoDB Atlas connection pooling with failover retry policies', done: true },
      { task: 'Construct Pydantic v2 schemas validating complex nested JSON pipelines', done: false },
    ],
    deliverable: 'Production-ready ASGI API gateway with live health telemetry',
  },
  {
    week: 2,
    title: 'Vector Embeddings & RAG Synergy',
    goal: 'Build retrieval-augmented intelligence pipelines connecting LLMs to databases.',
    tasks: [
      { task: 'Extract semantic embeddings from student resumes using Google Gemini Pro', done: true },
      { task: 'Implement Cosine Distance indexing over corporate job descriptions', done: false },
      { task: 'Benchmark prompt token latency across WatsonX and OpenAI providers', done: false },
    ],
    deliverable: 'Sub-100ms vector matching engine with similarity score rankings',
  },
  {
    week: 3,
    title: 'Multi-Agent Autonomous Orchestration',
    goal: 'Coordinate specialized background agents with event-driven communication.',
    tasks: [
      { task: 'Implement Master Orchestrator state machine in Python async coroutines', done: false },
      { task: 'Build STAR framework automated interview evaluation grader', done: false },
      { task: 'Add real-time SSE frontend stream visualizer with Framer Motion', done: false },
    ],
    deliverable: 'Autonomous interview coach conducting live interactive voice/text mocks',
  },
  {
    week: 4,
    title: 'Production Hardening & Placement Launch',
    goal: 'Deploy resilient cloud infrastructure with CI/CD automation.',
    tasks: [
      { task: 'Configure Render web service blueprint with multi-worker uvicorn daemon', done: false },
      { task: 'Deploy Vercel frontend with strict CSP headers and SPA fallback routing', done: false },
      { task: 'Execute end-to-end placement applications with 94%+ ATS match score', done: false },
    ],
    deliverable: 'Live production URL ready for Fortune 500 recruiter outreach',
  }
];

export const RoadmapScene: React.FC = () => {
  const [selectedDuration, setSelectedDuration] = useState<'4' | '8' | '12'>('4');
  const [activeWeekIndex, setActiveWeekIndex] = useState(0);
  const [weeks, setWeeks] = useState<WeekData[]>(ROADMAP_WEEKS);

  const currentWeek = weeks[activeWeekIndex];

  const handleToggleTask = (taskIdx: number) => {
    const updated = [...weeks];
    const target = updated[activeWeekIndex].tasks[taskIdx];
    target.done = !target.done;
    setWeeks(updated);

    if (target.done) {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#00f0ff', '#8a3ffc', '#0f62fe']
      });
    }
  };

  // Calculate progress
  const totalTasks = weeks.reduce((acc, w) => acc + w.tasks.length, 0);
  const completedTasks = weeks.reduce((acc, w) => acc + w.tasks.filter(t => t.done).length, 0);
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  return (
    <section
      id="trajectory"
      className="relative min-h-screen flex items-center justify-center py-24 px-4 sm:px-6 border-t border-white/5 bg-black/40 overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-ibm-blue/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-ibm-cyan/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Scene Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ibm-cyan/30 bg-ibm-cyan/10 text-xs font-mono text-ibm-cyan">
            <Map className="w-3.5 h-3.5" />
            <span>SCENE IV • QUANTUM TRAJECTORY</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Autonomous 4, 8 & 12-Week Trajectories.
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            No more ambiguous learning tutorials. The orchestrator breaks your journey down into week-by-week sprints with tangible GitHub capstones and real milestones.
          </p>

          {/* Duration Selector */}
          <div className="inline-flex p-1 rounded-xl glass-card border-white/10 mt-2">
            {(['4', '8', '12'] as const).map((dur) => (
              <button
                key={dur}
                onClick={() => setSelectedDuration(dur)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedDuration === dur
                    ? 'bg-gradient-to-r from-ibm-blue to-ibm-purple text-white shadow-glow-blue border border-ibm-cyan/30'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {dur}-Week Sprint
              </button>
            ))}
          </div>
        </div>

        {/* Roadmap Trajectory Interactive Deck */}
        <div className="glass-card rounded-2xl border-white/10 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative">
          
          {/* Progress Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white tracking-wide">
                  Enterprise AI Engineer Trajectory
                </h3>
              </div>
              <p className="text-xs text-gray-400 mt-1 font-mono">
                Duration: {selectedDuration} Weeks • Target: IBM, Stripe, Google Placements
              </p>
            </div>

            {/* Overall Progress Bar */}
            <div className="flex items-center gap-4">
              <div className="w-36 sm:w-48 bg-white/10 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-ibm-blue via-ibm-purple to-ibm-cyan h-full rounded-full transition-all duration-500 shadow-glow-cyan"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-sm font-bold font-mono text-ibm-cyan">{progressPercent}%</span>
            </div>
          </div>

          {/* Week Scrubber Navigation */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {weeks.map((w, idx) => {
              const isActive = activeWeekIndex === idx;
              const isDone = w.tasks.every(t => t.done);

              return (
                <button
                  key={w.week}
                  onClick={() => setActiveWeekIndex(idx)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isActive
                      ? 'bg-gradient-to-b from-ibm-blue/20 to-ibm-purple/20 border-ibm-cyan text-white shadow-glow-blue'
                      : 'bg-black/40 border-white/5 text-gray-400 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                    <span className={isActive ? 'text-ibm-cyan font-bold' : 'text-gray-500'}>
                      WEEK 0{w.week}
                    </span>
                    {isDone && <span className="text-emerald-400 font-bold">DONE</span>}
                  </div>
                  <div className="text-xs font-semibold text-white truncate">{w.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Week Task Details Panel */}
          <div className="bg-black/70 rounded-xl p-6 border border-white/10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-mono text-ibm-cyan uppercase tracking-wider">
                  WEEK 0{currentWeek.week} SPRINT BENCHMARK
                </span>
                <h4 className="text-xl font-bold text-white mt-0.5">{currentWeek.title}</h4>
                <p className="text-xs text-gray-400 mt-1">{currentWeek.goal}</p>
              </div>
            </div>

            {/* Checklist items */}
            <div className="space-y-3 mt-6">
              {currentWeek.tasks.map((task, tIdx) => (
                <div
                  key={tIdx}
                  onClick={() => handleToggleTask(tIdx)}
                  className={`flex items-start gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    task.done
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-gray-300'
                      : 'bg-white/5 border-white/5 text-white hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <button className="mt-0.5 text-ibm-cyan focus:outline-none">
                    {task.done ? (
                      <CheckSquare className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Square className="w-5 h-5 text-gray-500" />
                    )}
                  </button>
                  <div className="flex-1 text-xs sm:text-sm">
                    <span className={task.done ? 'line-through text-gray-500' : 'text-gray-200'}>
                      {task.task}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Week Deliverable Output */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-ibm-blue/10 to-ibm-purple/10 border border-ibm-blue/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 text-ibm-cyan">
                <Star className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span><strong>Milestone Capstone:</strong> {currentWeek.deliverable}</span>
              </div>
              <Link
                to="/signup"
                className="inline-flex items-center gap-1 text-xs font-bold text-white bg-ibm-blue px-3 py-1.5 rounded-lg hover:bg-ibm-blue/80 transition-colors self-start sm:self-auto"
              >
                Generate Mine
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default RoadmapScene;
