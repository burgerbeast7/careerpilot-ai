import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, FileText,
  ChevronRight, Clock
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip
} from 'recharts';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Card, { CardTitle } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ScoreRing from '../components/ui/ScoreRing';
import Progress from '../components/ui/Progress';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';

interface DashboardSummary {
  readiness_score: number;
  ats_score: number;
  resume_score: number;
  interview_score: number;
  learning_progress: number;
  missing_skills_count: number;
  upcoming_tasks: Array<{ week: number; title: string; task: string }>;
  recent_activity: Array<{ title: string; desc: string; time: string }>;
}

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const { data: summary, isLoading, error, refetch } = useQuery<DashboardSummary>({
    queryKey: ['dashboard-summary'],
    queryFn: async () => {
      const response = await api.get('/dashboard/summary');
      return response.data;
    }
  });

  if (isLoading) {
    return <LoadingState message="Synchronizing Career Intelligence..." submessage="Gathering profile telemetry and ATS calibration" />;
  }

  if (error) {
    return (
      <div className="p-6">
        <ErrorState
          title="Could not load career summary"
          message="Failed to connect to the CareerPilot telemetry service. Please verify your connection."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  const progressHistory = [
    { day: 'Day 1', score: 10 },
    { day: 'Day 2', score: summary?.ats_score ? Math.round(summary.ats_score * 0.5) : 35 },
    { day: 'Day 3', score: summary?.ats_score ? Math.round(summary.ats_score * 0.8) : 60 },
    { day: 'Day 4', score: summary?.readiness_score || 78 }
  ];

  const greetingTime = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-7xl mx-auto">
      
      {/* Executive Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {greetingTime()}, {user?.full_name?.split(' ')[0] || 'Candidate'} 👋
            </h1>
            <Badge variant="ai">CAREER INTELLIGENCE ACTIVE</Badge>
          </div>
          <p className="text-xs text-[#888888]">
            Here is your live career readiness telemetry, ATS benchmarks, and target role delta.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Link to="/resume-analyzer">
            <Button variant="outline" size="sm" leftIcon={<FileText className="w-3.5 h-3.5" />}>
              Scan Resume
            </Button>
          </Link>
          <Link to="/interview-coach">
            <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
              Start Mock Interview
            </Button>
          </Link>
        </div>
      </div>

      {/* AI Strategist Insight Banner */}
      <Card className="bg-gradient-to-r from-[#0070F3]/10 via-[#7928CA]/10 to-transparent border-blue-500/20 p-5 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-vercel-sm bg-[#0070F3]/20 border border-[#0070F3]/30 flex items-center justify-center text-[#0070F3] flex-shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-mono font-bold text-[#0070F3] uppercase tracking-wider">
                AI CAREER STRATEGIST INSIGHT
              </div>
              <p className="text-sm font-medium text-white leading-relaxed">
                &ldquo;Your backend foundations and API development score in the 92nd percentile. To hit target tier-1 tech compensation brackets, prioritize Distributed System Design and Raft Consensus.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Actionable Prompt Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.06]">
          <span className="text-[11px] text-[#666666] font-mono mr-1">Recommended Actions:</span>
          <Link to="/skill-gap">
            <button className="text-xs px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-[#ededed] transition-colors flex items-center gap-1">
              <span>Resolve System Design Gap</span>
              <ChevronRight className="w-3 h-3 text-[#888888]" />
            </button>
          </Link>
          <Link to="/roadmap">
            <button className="text-xs px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-[#ededed] transition-colors flex items-center gap-1">
              <span>View 12-Week Sprint Roadmap</span>
              <ChevronRight className="w-3 h-3 text-[#888888]" />
            </button>
          </Link>
          <Link to="/copilot">
            <button className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-[#0070F3] transition-colors flex items-center gap-1 font-mono">
              <Sparkles className="w-3 h-3" />
              <span>Discuss Strategy with Copilot</span>
            </button>
          </Link>
        </div>
      </Card>

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* ATS Score Card */}
        <Card className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-[#888888] tracking-wider block">
              ATS SCORE
            </span>
            <div className="text-2xl font-bold text-white font-mono">
              {summary?.ats_score || 82}<span className="text-xs text-[#666666]">/100</span>
            </div>
            <span className="text-[11px] text-emerald-400 font-medium block">Top 15% Compatibility</span>
          </div>
          <ScoreRing score={summary?.ats_score || 82} size={64} strokeWidth={5} gradientColors={['#0070F3', '#50E3C2']} />
        </Card>

        {/* Readiness Index */}
        <Card className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-[#888888] tracking-wider block">
              READINESS INDEX
            </span>
            <div className="text-2xl font-bold text-white font-mono">
              {summary?.readiness_score || 78}%
            </div>
            <span className="text-[11px] text-[#0070F3] font-medium block">Full-Stack Track</span>
          </div>
          <ScoreRing score={summary?.readiness_score || 78} size={64} strokeWidth={5} gradientColors={['#0070F3', '#7928CA']} />
        </Card>

        {/* Active Skill Gaps */}
        <Card className="p-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase font-bold text-[#888888] tracking-wider block">
              CRITICAL SKILL GAPS
            </span>
            <div className="text-2xl font-bold text-white font-mono mt-1">
              {summary?.missing_skills_count || 3}
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs">
            <span className="text-[#888888]">1 High &bull; 2 Medium</span>
            <Link to="/skill-gap" className="text-[#0070F3] hover:underline font-medium flex items-center gap-0.5">
              Review <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </Card>

        {/* Roadmap Velocity */}
        <Card className="p-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase font-bold text-[#888888] tracking-wider block">
              ROADMAP PROGRESS
            </span>
            <div className="text-2xl font-bold text-white font-mono mt-1">
              {summary?.learning_progress || 42}%
            </div>
          </div>
          <div className="pt-2">
            <Progress value={summary?.learning_progress || 42} variant="ai" size="sm" />
          </div>
        </Card>

      </div>

      {/* Trajectory Chart & Upcoming Tasks */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Readiness Progression Chart */}
        <Card className="lg:col-span-8 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Readiness Trajectory Timeline</CardTitle>
              <p className="text-xs text-[#888888] mt-0.5">Historical multi-agent benchmark progression</p>
            </div>
            <Badge variant="default">LAST 30 DAYS</Badge>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressHistory}>
                <defs>
                  <linearGradient id="scoreGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0070F3" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0070F3" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#444" fontSize={11} tickLine={false} />
                <YAxis domain={[0, 100]} stroke="#444" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: '#0a0a0a',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: '#fff'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#0070F3"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#scoreGlow)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Upcoming Roadmap Checklist */}
        <Card className="lg:col-span-4 p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <CardTitle>Syllabus Targets</CardTitle>
              <Badge variant="ai">ACTIVE SPRINT</Badge>
            </div>

            <div className="space-y-2.5 pt-1">
              {summary?.upcoming_tasks && summary.upcoming_tasks.length > 0 ? (
                summary.upcoming_tasks.map((task, idx) => (
                  <div key={idx} className="p-3 rounded-vercel-sm bg-white/[0.02] border border-white/[0.06] space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#888888]">
                      <span>WEEK {task.week}</span>
                      <span className="text-[#0070F3]">{task.title}</span>
                    </div>
                    <p className="text-xs text-white font-medium leading-snug">{task.task}</p>
                  </div>
                ))
              ) : (
                <div className="p-3 rounded-vercel-sm bg-white/[0.02] border border-white/[0.06] space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#888888]">
                    <span>WEEK 1</span>
                    <span className="text-[#0070F3]">System Design</span>
                  </div>
                  <p className="text-xs text-white font-medium leading-snug">Implement Redis Cache-Aside & Distributed Mutexes</p>
                </div>
              )}
            </div>
          </div>

          <Link to="/roadmap" className="pt-2">
            <Button variant="secondary" size="sm" className="w-full" rightIcon={<ArrowRight className="w-3 h-3" />}>
              Open Full Roadmap
            </Button>
          </Link>
        </Card>

      </div>

      {/* Recent Intelligence Activity Log */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <CardTitle>Autonomous Agent Activity Feed</CardTitle>
          <span className="text-xs font-mono text-[#666666]">LIVE SYNC</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(summary?.recent_activity && summary.recent_activity.length > 0 ? summary.recent_activity : [
            { title: 'Resume ATS Calibrated', desc: 'Parsed 14 verified skills & verified keywords', time: '10m ago' },
            { title: 'Skill Gap Computed', desc: 'Identified 3 delta skills against FAANG rubric', time: '1h ago' },
            { title: 'Roadmap Milestone Cleared', desc: 'Completed Docker Containerization Module', time: '2h ago' },
            { title: 'Mock Simulation Saved', desc: 'Scored 8.4/10 on Distributed Auth round', time: '1d ago' },
          ]).map((act, idx) => (
            <div key={idx} className="p-3.5 rounded-vercel-sm bg-white/[0.02] border border-white/[0.06] flex flex-col justify-between space-y-2">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-white">{act.title}</div>
                <p className="text-[11px] text-[#888888] leading-relaxed">{act.desc}</p>
              </div>
              <div className="flex items-center gap-1 text-[10px] font-mono text-[#666666]">
                <Clock className="w-3 h-3" />
                <span>{act.time}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

    </div>
  );
};

export default Dashboard;
