import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bot, ArrowRight, FileText, Cpu, Award, 
  Map, MessageSquare, Compass, CheckCircle2, 
  Sparkles, ShieldCheck, ChevronRight
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const FLOW_STEPS = [
  {
    id: 'resume',
    step: '01',
    title: 'Resume Intake',
    subtitle: 'Holographic Parsing & Extraction',
    icon: FileText,
    desc: 'Deep multi-modal parsing analyzes structural hierarchy, quantified impact, and tech stacks with zero hallucination.',
    metric: '98.4% Parsing Accuracy',
    preview: {
      header: 'EXTRACTED CANDIDATE DNA',
      items: ['FastAPI & Distributed Systems', 'PostgreSQL & Redis Pub/Sub', 'Kubernetes & Docker Containerization', '5+ Production Microservices']
    }
  },
  {
    id: 'analysis',
    step: '02',
    title: 'AI Analysis',
    subtitle: 'ATS Diagnostics & Rubrics',
    icon: Cpu,
    desc: 'Evaluates your profile against real job descriptions from Google, IBM, Stripe, and Meta.',
    metric: '82/100 ATS Compatibility',
    preview: {
      header: 'ATS COMPATIBILITY BREAKDOWN',
      items: ['Keyword Match: 86%', 'Technical Depth: 92%', 'Action Verb Score: 89%', 'Missing: System Design (High Priority)']
    }
  },
  {
    id: 'skills',
    step: '03',
    title: 'Skill Intelligence',
    subtitle: 'Target Gap Radar',
    icon: Award,
    desc: 'Uncovers exact delta gaps standing between your current profile and target compensation brackets.',
    metric: '3 Priority Gaps Identified',
    preview: {
      header: 'PRIORITY SKILL GAPS',
      items: ['01 System Design (High - 3 wks)', '02 Redis Cache-Aside (Med - 1 wk)', '03 Kubernetes Raft (Med - 2 wks)']
    }
  },
  {
    id: 'roadmap',
    step: '04',
    title: 'Career Roadmap',
    subtitle: 'Quantum Sprint Trajectory',
    icon: Map,
    desc: 'Generates structured 4, 8, or 12-week study syllabi with milestone tasks, hands-on capstone projects, and curated docs.',
    metric: '12-Week Sprint Optimized',
    preview: {
      header: 'SYLLABUS PROGRESSION',
      items: ['Phase 01: Distributed Caching (Week 1-3)', 'Phase 02: Consensus & Raft (Week 4-7)', 'Phase 03: Production Deployment (Week 8-12)']
    }
  },
  {
    id: 'interview',
    step: '05',
    title: 'Interview Studio',
    subtitle: 'High-Stakes Neural Simulation',
    icon: MessageSquare,
    desc: 'Conducts simulated technical and behavioral mock rounds with real-time STAR framework scoring and proctor feedback.',
    metric: '8.4/10 Average Mock Rating',
    preview: {
      header: 'MOCK EVALUATION REPORT',
      items: ['Situation & Task: 94%', 'Action & Architecture: 96%', 'Result & Metric Proof: 88%', 'Recommendation: Quantify p99 latencies']
    }
  },
  {
    id: 'opportunity',
    step: '06',
    title: 'Opportunity Match',
    subtitle: 'Autonomous Scout & Apply',
    icon: Compass,
    desc: 'Matches live openings matching your verified skill readiness and auto-synthesizes tailored cover letters.',
    metric: '94% Compatibility Match',
    preview: {
      header: 'ACTIVE MATCHES',
      items: ['IBM watsonx - AI Software Engineer ($180k)', 'Stripe - Distributed Systems ($210k)', 'Google Cloud - Solutions Architect ($195k)']
    }
  }
];

export const Landing: React.FC = () => {
  const [activeStep, setActiveStep] = useState(FLOW_STEPS[0]);

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between selection:bg-white/20 selection:text-white">
      
      {/* Top Minimal Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#000000]/80 backdrop-blur-md px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-vercel-sm bg-white text-black flex items-center justify-center font-bold text-xs">
              <Bot className="w-4 h-4 text-black" />
            </div>
            <span className="font-bold text-sm text-white tracking-tight">
              CareerPilot <span className="text-[10px] text-[#888888] font-mono px-1 py-0.2 rounded bg-white/[0.06] border border-white/[0.08] ml-1">AI</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6 text-xs text-[#888888]">
            <a href="#flow" className="hover:text-white transition-colors">How It Works</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#intelligence" className="hover:text-white transition-colors">Intelligence Flow</a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Get Started
              </Button>
            </Link>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative pt-20 pb-20 px-4 sm:px-6 overflow-hidden">
          {/* Subtle Background Radial */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-b from-[#0070F3]/10 via-[#7928CA]/5 to-transparent blur-3xl pointer-events-none" />
          
          <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
            
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-[#a1a1a1]">
              <Sparkles className="w-3 h-3 text-[#0070F3]" />
              <span>CAREERPILOT AI • THE CAREER INTELLIGENCE PLATFORM</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.08] max-w-4xl mx-auto">
              Your AI-Powered Career Intelligence Platform.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#888888] max-w-2xl mx-auto leading-relaxed">
              Understand your skills. Build your roadmap. Prepare for interviews. Land better opportunities.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
              <Link to="/signup" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Analyze My Career
                </Button>
              </Link>
              <a href="#flow" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Explore CareerPilot
                </Button>
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="pt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-[#666666]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-white" />
                98.4% ATS Accuracy
              </span>
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#0070F3]" />
                Zero-Retention Privacy
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Real-Time AI Proctoring
              </span>
            </div>

          </div>
        </section>

        {/* Interactive Career Intelligence Flow Visualizer */}
        <section id="flow" className="py-20 px-4 sm:px-6 border-t border-white/[0.08] bg-[#050505]">
          <div className="max-w-6xl mx-auto space-y-12">
            
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <Badge variant="ai">CAREER ACCELERATION WORKFLOW</Badge>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                From Resume to Dream Placement.
              </h2>
              <p className="text-xs sm:text-sm text-[#888888]">
                A unified multi-agent pipeline calibrating every milestone of your technical career journey.
              </p>
            </div>

            {/* Flow Step Selector Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {FLOW_STEPS.map((step) => {
                const isSelected = activeStep.id === step.id;
                const Icon = step.icon;

                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step)}
                    className={`p-3.5 rounded-vercel text-left transition-all duration-200 border flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#121212] border-white/30 text-white shadow-elevated'
                        : 'bg-[#0a0a0a] border-white/[0.06] text-[#888888] hover:text-white hover:border-white/[0.15]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono font-bold text-[#666666]">{step.step}</span>
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#666666]'}`} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white tracking-tight">{step.title}</div>
                      <div className="text-[10px] text-[#666666] truncate mt-0.5">{step.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Step Interactive Showcase Card */}
            <Card className="p-6 sm:p-8 bg-[#0c0c0c] border-white/[0.1] shadow-elevated">
              <div className="grid md:grid-cols-12 gap-8 items-center">
                
                {/* Step Info */}
                <div className="md:col-span-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="ai">STAGE {activeStep.step}</Badge>
                    <span className="text-xs font-mono text-[#888888]">{activeStep.metric}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {activeStep.title}: {activeStep.subtitle}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#888888] leading-relaxed">
                    {activeStep.desc}
                  </p>

                  <div className="pt-2">
                    <Link to="/signup">
                      <Button variant="primary" size="sm" rightIcon={<ChevronRight className="w-3.5 h-3.5" />}>
                        Test {activeStep.title} in Console
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Step Telemetry Preview Mock */}
                <div className="md:col-span-6">
                  <div className="p-5 rounded-vercel bg-[#050505] border border-white/[0.08] space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2 text-[10px] text-[#666666]">
                      <span>{activeStep.preview.header}</span>
                      <span className="text-emerald-400 font-bold">SYNCHRONIZED</span>
                    </div>

                    <div className="space-y-2 pt-1">
                      {activeStep.preview.items.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#ededed]">
                          <span className="text-[#0070F3] mt-0.5">›</span>
                          <span className="leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </Card>

          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="py-20 px-4 sm:px-6 border-t border-white/[0.08]">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <Badge variant="default">ENTERPRISE CAPABILITIES</Badge>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Architected for High-Impact Placements.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card interactive className="p-6 space-y-3">
                <FileText className="w-5 h-5 text-white" />
                <h4 className="text-sm font-semibold text-white">ATS Document Intelligence</h4>
                <p className="text-xs text-[#888888] leading-relaxed">
                  Deterministic keyword matching and structural syntax validation against enterprise screening filters.
                </p>
              </Card>

              <Card interactive className="p-6 space-y-3">
                <Map className="w-5 h-5 text-white" />
                <h4 className="text-sm font-semibold text-white">Quantum Skill Roadmaps</h4>
                <p className="text-xs text-[#888888] leading-relaxed">
                  Dynamic multi-week learning timelines that automatically adjust as you check off weekly milestone goals.
                </p>
              </Card>

              <Card interactive className="p-6 space-y-3">
                <MessageSquare className="w-5 h-5 text-white" />
                <h4 className="text-sm font-semibold text-white">Voice & Code AI Mock Chamber</h4>
                <p className="text-xs text-[#888888] leading-relaxed">
                  Simulate high-pressure technical and system design interviews calibrated with STAR framework feedback.
                </p>
              </Card>
            </div>
          </div>
        </section>

      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/[0.08] py-8 px-4 sm:px-8 bg-[#000000] text-xs text-[#666666]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-white" />
            <span className="font-semibold text-white">CareerPilot AI</span>
            <span>&bull;</span>
            <span className="font-mono text-[10px]">CREATED BY KUNAL CHAUHAN</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/login" className="hover:text-white transition-colors">Sign In</Link>
            <Link to="/signup" className="hover:text-white transition-colors">Sign Up</Link>
            <a href="#" className="hover:text-white transition-colors">Top &uarr;</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Landing;
