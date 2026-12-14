import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Map, CheckSquare, Square, Trophy, 
  Sparkles, Download,
  X, RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import api, { getApiUrl } from '../services/api';
import AgentVisualizer from '../components/AgentVisualizer';
import type { AgentLog } from '../components/AgentVisualizer';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Progress from '../components/ui/Progress';
import EmptyState from '../components/ui/EmptyState';

interface Task {
  task: string;
  completed: boolean;
}

interface WeekRoadmap {
  week: number;
  title: string;
  tasks: Task[];
}

interface RoadmapItem {
  id: string | number;
  duration_weeks: string;
  weekly_goals: string[];
  tasks_data: WeekRoadmap[];
  progress_percentage: number;
  created_at: string;
}

export const Roadmap: React.FC = () => {
  const [durationWeeks, setDurationWeeks] = useState('8');
  const [activeWeek, setActiveWeek] = useState(1);
  const [targetJob, setTargetJob] = useState<any>(null);

  useEffect(() => {
    const jobStr = localStorage.getItem('target_job');
    if (jobStr) {
      try {
        setTargetJob(JSON.parse(jobStr));
      } catch {}
    }
  }, []);

  const handleClearAlignment = () => {
    localStorage.removeItem('target_job');
    setTargetJob(null);
  };

  // Streaming state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeAgent, setActiveAgent] = useState('orchestrator');
  const [statusText, setStatusText] = useState('');
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [currentResult, setCurrentResult] = useState<RoadmapItem | null>(null);

  // Load latest roadmap
  const { data: latestRoadmap, refetch: refetchLatest } = useQuery<RoadmapItem>({
    queryKey: ['latest-roadmap'],
    queryFn: async () => {
      const response = await api.get('/roadmap/latest');
      return response.data;
    },
    retry: false
  });

  useEffect(() => {
    if (latestRoadmap) {
      setCurrentResult(latestRoadmap);
      if (latestRoadmap.tasks_data && latestRoadmap.tasks_data.length > 0) {
        setActiveWeek(latestRoadmap.tasks_data[0].week);
      }
    }
  }, [latestRoadmap]);

  const handleStartAnalysis = async () => {
    setLogs([]);
    setCurrentResult(null);
    setIsAnalyzing(true);
    setStatusText('Synthesizing dynamic syllabus and milestone trajectory...');
    setActiveAgent('orchestrator');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(getApiUrl('/roadmap/generate'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          duration_weeks: durationWeeks,
          recommendation_id: targetJob ? targetJob.id : undefined
        })
      });

      if (!response.ok) {
        throw new Error('Roadmap generation failed');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error('Failed to create stream reader.');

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
                setIsAnalyzing(false);
                refetchLatest().then((res) => {
                  if (res.data) {
                    setCurrentResult(res.data);
                    if (res.data.tasks_data && res.data.tasks_data.length > 0) {
                      setActiveWeek(res.data.tasks_data[0].week);
                    }
                  }
                });
                confetti({
                  particleCount: 80,
                  spread: 60,
                  origin: { y: 0.7 }
                });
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
      setStatusText('Generation failed.');
    }
  };

  const handleToggleTask = async (weekIdx: number, taskIdx: number, currentCompleted: boolean) => {
    if (!currentResult) return;

    try {
      const response = await api.post('/roadmap/task-toggle', {
        week_index: weekIdx,
        task_index: taskIdx,
        completed: !currentCompleted
      });

      const { progress_percentage, tasks_data } = response.data;
      
      setCurrentResult(prev => {
        if (!prev) return null;
        return {
          ...prev,
          progress_percentage,
          tasks_data
        };
      });

      if (!currentCompleted && progress_percentage === 100) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
    } catch (e) {
      console.error('Task toggle error', e);
    }
  };

  const downloadPDF = async () => {
    try {
      const response = await api.get('/roadmap/export-pdf', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `CareerPilot-Roadmap-${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (e) {
      console.error('Download PDF error', e);
    }
  };

  const currentWeekData = currentResult?.tasks_data?.find(w => w.week === activeWeek) || currentResult?.tasks_data?.[0];

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Career Roadmap</h1>
            <Badge variant="ai">QUANTUM TIMELINE</Badge>
          </div>
          <p className="text-xs text-[#888888]">
            Your personalized multi-week sprint to eliminate skill deficits and achieve placement readiness.
          </p>
        </div>

        {currentResult && (
          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Download className="w-3.5 h-3.5" />}
              onClick={downloadPDF}
            >
              Export Syllabus
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleStartAnalysis}
              isLoading={isAnalyzing}
              rightIcon={<RefreshCw className="w-3.5 h-3.5" />}
            >
              Regenerate
            </Button>
          </div>
        )}
      </div>

      {/* Target Job Alignment Alert Banner */}
      {targetJob && (
        <div className="p-4 rounded-vercel bg-[#0070F3]/10 border border-[#0070F3]/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#0070F3] animate-pulse" />
            <div className="text-xs">
              <span className="font-semibold text-white">Target Job Alignment: </span>
              <span className="text-[#0070F3] font-medium">{targetJob.job_title}</span> at <span className="text-white">{targetJob.company}</span>
            </div>
          </div>
          <button
            onClick={handleClearAlignment}
            className="text-xs text-[#888888] hover:text-white flex items-center gap-1 font-mono"
          >
            <X className="w-3.5 h-3.5" /> Clear Alignment
          </button>
        </div>
      )}

      {/* Sprint Setup & Overall Progress Banner */}
      <Card className="p-6 space-y-4 bg-gradient-to-r from-white/[0.02] to-white/[0.04]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#888888] uppercase tracking-wider block">Sprint Duration</span>
            <div className="flex items-center gap-2 pt-1">
              {['4', '8', '12'].map((weeks) => (
                <button
                  key={weeks}
                  onClick={() => setDurationWeeks(weeks)}
                  className={`px-3 py-1.5 rounded-vercel-sm text-xs font-mono font-medium transition-all ${
                    durationWeeks === weeks
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'bg-white/[0.04] text-[#888888] hover:text-white border border-white/[0.06]'
                  }`}
                >
                  {weeks} WEEKS
                </button>
              ))}
            </div>
          </div>

          {!currentResult && (
            <Button
              variant="primary"
              size="md"
              onClick={handleStartAnalysis}
              isLoading={isAnalyzing}
              rightIcon={<Sparkles className="w-3.5 h-3.5" />}
            >
              Generate AI Syllabus
            </Button>
          )}

          {currentResult && (
            <div className="w-full md:w-72 space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#888888]">Overall Completion</span>
                <span className="text-white font-bold">{currentResult.progress_percentage}%</span>
              </div>
              <Progress value={currentResult.progress_percentage} variant="ai" size="sm" />
            </div>
          )}
        </div>
      </Card>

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

      {/* Main Roadmap Timeline Layout */}
      {currentResult && currentResult.tasks_data && currentResult.tasks_data.length > 0 ? (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Weekly Navigation Timeline */}
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-mono text-[#666666] uppercase tracking-wider pb-1">
              SYLLABUS TIMELINE
            </div>

            {currentResult.tasks_data.map((w) => {
              const isActive = activeWeek === w.week;
              const completedCount = w.tasks.filter(t => t.completed).length;
              const isAllDone = completedCount === w.tasks.length && w.tasks.length > 0;

              return (
                <button
                  key={w.week}
                  onClick={() => setActiveWeek(w.week)}
                  className={`w-full p-3.5 rounded-vercel text-left transition-all duration-150 border flex items-center justify-between ${
                    isActive
                      ? 'bg-[#121212] border-white/25 text-white shadow-elevated'
                      : 'bg-[#0a0a0a] border-white/[0.06] text-[#888888] hover:text-white hover:border-white/[0.12]'
                  }`}
                >
                  <div className="space-y-0.5 truncate pr-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-[#666666]">WEEK {w.week}</span>
                      {isAllDone && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      )}
                    </div>
                    <div className="text-xs font-semibold text-white truncate">{w.title}</div>
                  </div>

                  <div className="text-[11px] font-mono text-[#666666]">
                    {completedCount}/{w.tasks.length}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Week Tasks & Milestone Project */}
          <div className="lg:col-span-8 space-y-6">
            {currentWeekData && (
              <Card className="p-6 space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="ai">WEEK {currentWeekData.week}</Badge>
                      <h3 className="text-base font-bold text-white tracking-tight">
                        {currentWeekData.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#888888]">
                      Complete all weekly deliverables to advance your readiness score.
                    </p>
                  </div>

                  <div className="text-xs font-mono text-[#888888]">
                    {currentWeekData.tasks.filter(t => t.completed).length} of {currentWeekData.tasks.length} Completed
                  </div>
                </div>

                {/* Tasks List */}
                <div className="space-y-2.5">
                  {currentWeekData.tasks.map((task, tIdx) => {
                    const weekIdx = currentResult.tasks_data.findIndex(w => w.week === currentWeekData.week);

                    return (
                      <div
                        key={tIdx}
                        onClick={() => handleToggleTask(weekIdx, tIdx, task.completed)}
                        className={`p-3.5 rounded-vercel-sm border transition-all cursor-pointer flex items-start gap-3 ${
                          task.completed
                            ? 'bg-emerald-500/[0.03] border-emerald-500/20 text-white'
                            : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.15] text-[#ededed]'
                        }`}
                      >
                        <div className="pt-0.5 flex-shrink-0 text-emerald-400">
                          {task.completed ? (
                            <CheckSquare className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Square className="w-4 h-4 text-[#666666]" />
                          )}
                        </div>

                        <div className="space-y-1 flex-1">
                          <p className={`text-xs leading-relaxed ${task.completed ? 'line-through text-[#888888]' : 'text-white font-medium'}`}>
                            {task.task}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Capstone Milestone Project Preview */}
                <div className="p-4 rounded-vercel bg-white/[0.02] border border-white/[0.08] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <span>Week {currentWeekData.week} Capstone Deliverable</span>
                  </div>
                  <p className="text-xs text-[#888888] leading-relaxed">
                    Build and push a production repository demonstrating the concepts learned this week. Add repository URL to your CareerPilot portfolio for verification.
                  </p>
                </div>
              </Card>
            )}
          </div>

        </div>
      ) : !isAnalyzing && (
        <Card className="p-12 text-center">
          <EmptyState
            icon={Map}
            title="No Active Roadmap Syllabus"
            description="Select your sprint duration above and generate your customized quantum career syllabus."
            actionLabel="Generate AI Syllabus"
            onAction={handleStartAnalysis}
          />
        </Card>
      )}

    </div>
  );
};

export default Roadmap;
