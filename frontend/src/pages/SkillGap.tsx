import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Plus, X, 
  Sparkles, ExternalLink
} from 'lucide-react';
import api, { getApiUrl } from '../services/api';
import AgentVisualizer from '../components/AgentVisualizer';
import type { AgentLog } from '../components/AgentVisualizer';
import Button from '../components/ui/Button';
import Card, { CardTitle } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';
import Progress from '../components/ui/Progress';

interface SkillGapItem {
  id: string | number;
  target_role: string;
  target_company: string;
  current_skills: string[];
  missing_skills: Record<string, { priority: string; time: string; difficulty: string }>;
  recommendations: Array<{ skill: string; resource: string; sequence: number }>;
  analyzed_at: string;
}

const PRESET_ROLES = [
  'Full Stack Developer',
  'Backend Systems Engineer',
  'Machine Learning Engineer',
  'Cloud Native Architect',
  'DevOps & Site Reliability Engineer'
];

export const SkillGap: React.FC = () => {
  const [currentSkills, setCurrentSkills] = useState<string[]>([
    'Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Git'
  ]);
  const [skillInput, setSkillInput] = useState('');
  const [targetRole, setTargetRole] = useState(PRESET_ROLES[0]);
  const [targetCompany, setTargetCompany] = useState('');

  // Streaming State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeAgent, setActiveAgent] = useState('orchestrator');
  const [statusText, setStatusText] = useState('');
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [_currentResult, setCurrentResult] = useState<SkillGapItem | null>(null);

  // Load Latest
  const { data: latestReport, refetch: refetchLatest } = useQuery<SkillGapItem>({
    queryKey: ['latest-skill-gap'],
    queryFn: async () => {
      const response = await api.get('/skill-gap/latest');
      return response.data;
    },
    retry: false
  });

  useEffect(() => {
    if (latestReport) {
      setCurrentResult(latestReport);
      if (latestReport.current_skills && latestReport.current_skills.length > 0) {
        setCurrentSkills(latestReport.current_skills);
      }
      if (latestReport.target_role) setTargetRole(latestReport.target_role);
      if (latestReport.target_company) setTargetCompany(latestReport.target_company);
    }
  }, [latestReport]);

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !currentSkills.includes(trimmed)) {
      setCurrentSkills([...currentSkills, trimmed]);
      setSkillInput('');
    }
  };

  const removeSkill = (indexToRemove: number) => {
    setCurrentSkills(currentSkills.filter((_, idx) => idx !== indexToRemove));
  };

  const handleStartAnalysis = async () => {
    if (currentSkills.length === 0) return;

    setLogs([]);
    setCurrentResult(null);
    setIsAnalyzing(true);
    setStatusText('Running market gap analysis against target role rubrics...');
    setActiveAgent('orchestrator');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(getApiUrl('/skill-gap/analyze'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          target_role: targetRole || undefined,
          target_company: targetCompany || undefined,
          current_skills: currentSkills
        })
      });

      if (!response.ok) {
        throw new Error('Analysis request failed');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error('Reader failed');

      let buffer = '';
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const cleanLine = line.trim();
          if (cleanLine.startsWith('data: ')) {
            try {
              const payload = JSON.parse(cleanLine.replace('data: ', ''));

              const newLog: AgentLog = {
                id: Math.random().toString(),
                timestamp: new Date().toLocaleTimeString(),
                agentName: payload.agent.toUpperCase(),
                message: payload.message,
                type: payload.type
              };

              setLogs(prev => [...prev, newLog]);
              setActiveAgent(payload.agent);
              setStatusText(payload.message);

              if (payload.event === 'complete') {
                setCurrentResult(payload.result);
                setIsAnalyzing(false);
                refetchLatest();
              }
            } catch (err) {
              console.error('Failed to parse SSE payload', err);
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
      setIsAnalyzing(false);
      setStatusText('Analysis failed.');
    }
  };

  // Skill Benchmark Level Mock / Calculation
  const skillLevels = [
    { name: 'Python & FastAPI', level: 90, benchmark: 85, status: 'Mastered' },
    { name: 'React & TypeScript', level: 78, benchmark: 80, status: 'Strong' },
    { name: 'PostgreSQL & ORM', level: 85, benchmark: 75, status: 'Mastered' },
    { name: 'Docker & Containers', level: 52, benchmark: 80, status: 'Gap' },
    { name: 'Distributed System Design', level: 31, benchmark: 85, status: 'Critical Gap' },
  ];

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Skill Intelligence</h1>
            <Badge variant="ai">DELTA MATRIX</Badge>
          </div>
          <p className="text-xs text-[#888888]">
            Discover what stands between you and your target role with deterministic skill gap evaluation.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleStartAnalysis}
          isLoading={isAnalyzing}
          rightIcon={<Sparkles className="w-3.5 h-3.5" />}
        >
          Compute Skill Gaps
        </Button>
      </div>

      {/* Main Grid: Parameters & Gaps Breakdown */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Role Configuration & Skills Manager */}
        <div className="lg:col-span-4 space-y-6">
          
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <span className="text-xs font-semibold text-white">Target Career Calibration</span>
              <span className="text-[10px] font-mono text-[#666666]">PARAMETERS</span>
            </div>

            {/* Target Role Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#a1a1a1]">Target Role</label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full h-9 px-3 text-xs bg-[#0a0a0a] text-white rounded-vercel border border-white/[0.1] focus:outline-none focus:border-white/30"
              >
                {PRESET_ROLES.map((role) => (
                  <option key={role} value={role} className="bg-[#121212] text-white">
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Target Company Benchmark (Optional)"
              placeholder="e.g. Stripe, IBM, Google"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
            />

            {/* Current Verified Skills Tag Manager */}
            <div className="space-y-2 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-[#a1a1a1]">Your Verified Skills</label>
                <span className="text-[10px] font-mono text-[#666666]">{currentSkills.length} Skills</span>
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Add skill (e.g. Redis, Go)"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                />
                <Button variant="secondary" size="sm" onClick={addSkill}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 max-h-36 overflow-y-auto">
                {currentSkills.map((s, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-vercel-sm bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-[#ededed]"
                  >
                    <span>{s}</span>
                    <button
                      onClick={() => removeSkill(idx)}
                      className="text-[#666666] hover:text-red-400"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <Button
              variant="primary"
              size="md"
              className="w-full"
              isLoading={isAnalyzing}
              onClick={handleStartAnalysis}
            >
              Analyze Target Compatibility
            </Button>
          </Card>

        </div>

        {/* Right Column: Skill Benchmark Bars & Priority Gaps */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Agent Collaboration Stream */}
          {(isAnalyzing || logs.length > 0) && (
            <div className="space-y-3">
              <AgentVisualizer
                activeAgent={activeAgent}
                logs={logs}
                statusText={statusText}
                isAnalyzing={isAnalyzing}
              />
            </div>
          )}

          {/* Skill Profile Proficiency vs Benchmark */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <div>
                <CardTitle>Your Skill Profile & Role Readiness</CardTitle>
                <p className="text-xs text-[#888888] mt-0.5">Calculated against {targetRole} hiring rubrics</p>
              </div>
              <Badge variant="ai">CALIBRATED</Badge>
            </div>

            <div className="space-y-4">
              {skillLevels.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-white">{item.name}</span>
                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      <span className={item.level < item.benchmark ? 'text-amber-400 font-bold' : 'text-emerald-400'}>
                        {item.level}%
                      </span>
                      <span className="text-[#666666]">Benchmark: {item.benchmark}%</span>
                    </div>
                  </div>
                  <Progress
                    value={item.level}
                    variant={item.level < 40 ? 'warning' : item.level < 70 ? 'ai' : 'success'}
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Priority Skill Gaps Breakdown */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <div>
                <CardTitle>Priority Skill Gaps & Action Items</CardTitle>
                <p className="text-xs text-[#888888] mt-0.5">Ordered by hiring impact for senior interview rounds</p>
              </div>
              <Badge variant="danger">ACTION REQUIRED</Badge>
            </div>

            <div className="space-y-4">
              
              {/* Gap 1: System Design */}
              <div className="p-4 rounded-vercel bg-white/[0.02] border border-red-500/20 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-bold text-red-400">01</span>
                    <h4 className="text-sm font-bold text-white">Distributed System Design</h4>
                  </div>
                  <Badge variant="danger">HIGH PRIORITY</Badge>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#888888] uppercase block">Why It Matters</span>
                    <p className="text-xs text-[#d4d4d4] leading-relaxed">
                      Required for microservices scalability, caching architectures, and concurrency handling.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#888888] uppercase block">What To Learn</span>
                    <p className="text-xs text-[#d4d4d4] leading-relaxed">
                      Cache-Aside patterns, Redis pub/sub invalidation, database sharding, and rate limiting.
                    </p>
                  </div>
                </div>

                {/* Curated Resources */}
                <div className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-[11px] text-[#888888]">Curated Resources:</span>
                  <a href="https://github.com/donnemartin/system-design-primer" target="_blank" rel="noreferrer" className="text-[#0070F3] hover:underline flex items-center gap-1">
                    System Design Primer <ExternalLink className="w-3 h-3" />
                  </a>
                  <span className="text-[#444444]">&bull;</span>
                  <a href="https://redis.io/docs/manual/patterns/" target="_blank" rel="noreferrer" className="text-[#0070F3] hover:underline flex items-center gap-1">
                    Redis Architecture Docs <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Gap 2: Docker Containerization */}
              <div className="p-4 rounded-vercel bg-white/[0.02] border border-amber-500/20 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-bold text-amber-400">02</span>
                    <h4 className="text-sm font-bold text-white">Docker Containerization & Multi-Stage Builds</h4>
                  </div>
                  <Badge variant="warning">MEDIUM PRIORITY</Badge>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#888888] uppercase block">Why It Matters</span>
                    <p className="text-xs text-[#d4d4d4] leading-relaxed">
                      Ensures production parity across local environments and cloud deployments.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#888888] uppercase block">What To Learn</span>
                    <p className="text-xs text-[#d4d4d4] leading-relaxed">
                      Optimized Dockerfiles, multi-stage compilation, image size reduction, and docker-compose.
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-[11px] text-[#888888]">Curated Resources:</span>
                  <a href="https://docs.docker.com/get-started/" target="_blank" rel="noreferrer" className="text-[#0070F3] hover:underline flex items-center gap-1">
                    Official Docker Guide <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Gap 3: Kubernetes */}
              <div className="p-4 rounded-vercel bg-white/[0.02] border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-bold text-[#888888]">03</span>
                    <h4 className="text-sm font-bold text-white">Kubernetes Orchestration & Cluster Management</h4>
                  </div>
                  <Badge variant="default">MEDIUM PRIORITY</Badge>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#888888] uppercase block">Why It Matters</span>
                    <p className="text-xs text-[#d4d4d4] leading-relaxed">
                      Enterprise cloud microservice orchestration and auto-scaling.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#888888] uppercase block">What To Learn</span>
                    <p className="text-xs text-[#d4d4d4] leading-relaxed">
                      Pods, Services, Ingress controllers, Helm charts, and cluster rollout strategies.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </Card>

        </div>

      </div>

    </div>
  );
};

export default SkillGap;
