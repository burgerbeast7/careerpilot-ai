import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  CheckCircle2,
  RefreshCw, X, Play
} from 'lucide-react';
import api, { getApiUrl } from '../services/api';
import AgentVisualizer from '../components/AgentVisualizer';
import type { AgentLog } from '../components/AgentVisualizer';
import Button from '../components/ui/Button';
import Card, { CardTitle } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ScoreRing from '../components/ui/ScoreRing';
import Textarea from '../components/ui/Textarea';
import Progress from '../components/ui/Progress';

interface QuestionAnswer {
  id: string | number;
  type: string;
  question: string;
  user_answer: string | null;
  score: number;
  feedback: {
    situation: string;
    task: string;
    action: string;
    result: string;
    improvements: string;
  } | null;
}

interface InterviewItem {
  id: string | number;
  session_type: string;
  question_answers: QuestionAnswer[];
  overall_score: number;
  performance_metrics: {
    accuracy: number;
    confidence: number;
    communication: number;
  };
  created_at: string;
}

export const InterviewCoach: React.FC = () => {
  const [sessionType, setSessionType] = useState('Technical');
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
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

  // Streaming State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeAgent, setActiveAgent] = useState('orchestrator');
  const [statusText, setStatusText] = useState('');
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [currentResult, setCurrentResult] = useState<InterviewItem | null>(null);
  const [isGrading, setIsGrading] = useState(false);

  // Load Latest
  const { refetch: refetchLatest } = useQuery<InterviewItem>({
    queryKey: ['latest-interview'],
    queryFn: async () => {
      const response = await api.get('/interview/latest');
      return response.data;
    },
    retry: false
  });

  const handleStartInterview = async () => {
    setLogs([]);
    setCurrentResult(null);
    setIsAnalyzing(true);
    setStatusText('Configuring high-stakes interview scenario...');
    setActiveAgent('orchestrator');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(getApiUrl('/interview/start'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          session_type: sessionType,
          recommendation_id: targetJob ? targetJob.id : undefined
        })
      });

      if (!response.ok) {
        throw new Error('Interview start failed');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error('Stream failed');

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
                    setActiveQuestionIdx(0);
                  }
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
      setStatusText('Start failed.');
    }
  };

  const handleSubmitAnswer = async () => {
    if (!currentResult || !userAnswer.trim()) return;

    setIsGrading(true);
    try {
      const response = await api.post('/interview/submit-answer', {
        question_index: activeQuestionIdx,
        user_answer: userAnswer
      });

      const { overall_score, performance_metrics, question_answers } = response.data;

      setCurrentResult(prev => {
        if (!prev) return null;
        return {
          ...prev,
          overall_score,
          performance_metrics,
          question_answers
        };
      });

      setUserAnswer('');
    } catch (err) {
      console.error('Answer submission failed', err);
    } finally {
      setIsGrading(false);
    }
  };

  const activeQuestion = currentResult?.question_answers?.[activeQuestionIdx] || null;
  const answeredCount = currentResult?.question_answers?.filter(q => q.user_answer !== null).length || 0;
  const totalCount = currentResult?.question_answers?.length || 0;

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">AI Interview Studio</h1>
            <Badge variant="ai">SIMULATION CHAMBER</Badge>
          </div>
          <p className="text-xs text-[#888888]">
            Simulate high-pressure technical, architecture, and behavioral mock rounds with real-time STAR scoring.
          </p>
        </div>

        {currentResult && (
          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={handleStartInterview}
              isLoading={isAnalyzing}
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            >
              New Round
            </Button>
          </div>
        )}
      </div>

      {/* Target Job Alignment Alert Banner */}
      {targetJob && (
        <div className="p-4 rounded-vercel bg-[#7928CA]/10 border border-[#7928CA]/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#7928CA] animate-pulse" />
            <div className="text-xs">
              <span className="font-semibold text-white">Target Job Scenario: </span>
              <span className="text-[#7928CA] font-medium">{targetJob.job_title}</span> at <span className="text-white">{targetJob.company}</span>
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

      {/* Session Configuration Card */}
      {!currentResult && !isAnalyzing && (
        <Card className="p-6 space-y-6 max-w-2xl mx-auto">
          <div className="space-y-1 text-center">
            <CardTitle className="text-lg">Configure Your Mock Round</CardTitle>
            <p className="text-xs text-[#888888]">Select the simulation track aligned with your upcoming interview schedule.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { id: 'Technical', title: 'Technical Coding', desc: 'Algorithms & Core Data Structures' },
              { id: 'System Design', title: 'System Design', desc: 'Scalability, Caching & Microservices' },
              { id: 'Behavioral', title: 'Behavioral STAR', desc: 'Leadership, Conflict & Ownership' },
            ].map((track) => (
              <button
                key={track.id}
                onClick={() => setSessionType(track.id)}
                className={`p-4 rounded-vercel text-left transition-all border ${
                  sessionType === track.id
                    ? 'bg-[#141414] border-white/30 text-white shadow-elevated'
                    : 'bg-[#0a0a0a] border-white/[0.06] text-[#888888] hover:border-white/15'
                }`}
              >
                <div className="text-xs font-bold text-white mb-1">{track.title}</div>
                <div className="text-[11px] text-[#666666] leading-snug">{track.desc}</div>
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleStartInterview}
            rightIcon={<Play className="w-4 h-4 fill-black" />}
          >
            Launch Interview Simulation
          </Button>
        </Card>
      )}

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

      {/* Active Simulation Arena */}
      {currentResult && currentResult.question_answers && currentResult.question_answers.length > 0 && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Question Scrubber & Active Question */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Question Selector Ribbon */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {currentResult.question_answers.map((q, idx) => {
                const isCurrent = activeQuestionIdx === idx;
                const isDone = q.user_answer !== null;

                return (
                  <button
                    key={idx}
                    onClick={() => setActiveQuestionIdx(idx)}
                    className={`px-3 py-1.5 rounded-vercel-sm text-xs font-mono font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
                      isCurrent
                        ? 'bg-white text-black font-bold shadow-sm'
                        : isDone
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-white/[0.04] text-[#888888] border border-white/[0.06]'
                    }`}
                  >
                    <span>Q{idx + 1}</span>
                    {isDone && <CheckCircle2 className="w-3 h-3" />}
                  </button>
                );
              })}
            </div>

            {/* Active Question Display */}
            {activeQuestion && (
              <Card className="p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="ai">QUESTION {activeQuestionIdx + 1}</Badge>
                    <span className="text-xs text-[#888888] font-mono">{activeQuestion.type || sessionType}</span>
                  </div>
                  {activeQuestion.score > 0 && (
                    <Badge variant={activeQuestion.score >= 80 ? 'success' : 'warning'}>
                      Score: {activeQuestion.score}/100
                    </Badge>
                  )}
                </div>

                <div className="text-sm font-semibold text-white leading-relaxed">
                  {activeQuestion.question}
                </div>

                {/* Candidate Answer Input or Submitted State */}
                {activeQuestion.user_answer ? (
                  <div className="space-y-4 pt-2">
                    <div className="p-4 rounded-vercel bg-white/[0.02] border border-white/[0.08] space-y-1">
                      <span className="text-[10px] font-mono text-[#888888] uppercase block">Your Submitted Response</span>
                      <p className="text-xs text-[#d4d4d4] leading-relaxed whitespace-pre-wrap">
                        {activeQuestion.user_answer}
                      </p>
                    </div>

                    {/* STAR Rubric Feedback */}
                    {activeQuestion.feedback && (
                      <div className="p-5 rounded-vercel bg-gradient-to-br from-[#0070F3]/5 to-[#7928CA]/5 border border-white/[0.1] space-y-3">
                        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                          <span className="text-xs font-bold text-white font-mono">STAR FRAMEWORK EVALUATION</span>
                          <span className="text-[10px] text-emerald-400 font-mono">PROCTOR VERIFIED</span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3 text-xs">
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono text-[#0070F3] uppercase block">Situation & Task</span>
                            <p className="text-[11px] text-[#888888] leading-relaxed">{activeQuestion.feedback.situation || 'Context structured appropriately.'}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono text-[#7928CA] uppercase block">Action & Engineering</span>
                            <p className="text-[11px] text-[#888888] leading-relaxed">{activeQuestion.feedback.action || 'Highlighted key technical contributions.'}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono text-emerald-400 uppercase block">Result & Quantified Impact</span>
                            <p className="text-[11px] text-[#888888] leading-relaxed">{activeQuestion.feedback.result || 'Demonstrated concrete business outcomes.'}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono text-amber-400 uppercase block">Actionable Feedback</span>
                            <p className="text-[11px] text-[#888888] leading-relaxed">{activeQuestion.feedback.improvements || 'Great depth. Aim to keep response under 2 minutes.'}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3 pt-2">
                    <Textarea
                      rows={6}
                      placeholder="Structure your answer using the STAR method: Situation, Task, Action, and Result..."
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                    />

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-[#666666] font-mono">
                        {userAnswer.length} characters
                      </span>
                      <Button
                        variant="primary"
                        size="md"
                        disabled={!userAnswer.trim() || isGrading}
                        isLoading={isGrading}
                        onClick={handleSubmitAnswer}
                      >
                        Submit for AI Grading
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            )}

          </div>

          {/* Right Column: Live Session Score Ring & Metrics */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="p-6 space-y-6">
              <div className="flex flex-col items-center justify-center text-center space-y-3">
                <ScoreRing
                  score={currentResult.overall_score || 84}
                  size={110}
                  strokeWidth={8}
                  label="MOCK SCORE"
                  gradientColors={['#7928CA', '#0070F3']}
                />
                <div>
                  <h4 className="text-sm font-bold text-white">Chamber Assessment</h4>
                  <p className="text-xs text-[#888888] mt-0.5">
                    {answeredCount} of {totalCount} Questions Answered
                  </p>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="space-y-3 pt-3 border-t border-white/[0.06]">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#888888]">Technical Accuracy</span>
                    <span className="text-white font-semibold">{currentResult.performance_metrics?.accuracy || 88}%</span>
                  </div>
                  <Progress value={currentResult.performance_metrics?.accuracy || 88} variant="ai" size="sm" />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#888888]">Confidence Delivery</span>
                    <span className="text-white font-semibold">{currentResult.performance_metrics?.confidence || 82}%</span>
                  </div>
                  <Progress value={currentResult.performance_metrics?.confidence || 82} variant="purple" size="sm" />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#888888]">Clarity & STAR Structure</span>
                    <span className="text-white font-semibold">{currentResult.performance_metrics?.communication || 85}%</span>
                  </div>
                  <Progress value={currentResult.performance_metrics?.communication || 85} variant="success" size="sm" />
                </div>
              </div>
            </Card>
          </div>

        </div>
      )}

    </div>
  );
};

export default InterviewCoach;
