import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { 
  Compass, ChevronRight, ChevronLeft, Search,
  Sparkles, MessageSquare, FileText
} from 'lucide-react';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';
import EmptyState from '../components/ui/EmptyState';
import LoadingState from '../components/ui/LoadingState';

interface JobRecommendation {
  id: string | number;
  job_title: string;
  company: string;
  match_score: string | number;
  match_explanation: string;
  required_skills: string[];
  status: string; // "Recommended" | "Applied" | "Interviewing" | "Offered" | "Rejected"
  job_description?: string;
  apply_url?: string;
}

const STAGES = [
  { id: 'Recommended', label: 'Recommended', color: 'text-[#0070F3]' },
  { id: 'Applied', label: 'Applied', color: 'text-purple-400' },
  { id: 'Interviewing', label: 'Interviewing', color: 'text-amber-400' },
  { id: 'Offered', label: 'Offered', color: 'text-emerald-400' },
  { id: 'Rejected', label: 'Archived', color: 'text-[#666666]' }
];

export const Recommendations: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'kanban'>('grid');

  // Query recommendations
  const { data: jobList = [], refetch: refetchJobs, isLoading } = useQuery<JobRecommendation[]>({
    queryKey: ['job-recommendations'],
    queryFn: async () => {
      const response = await api.get('/recommendations/list');
      return response.data;
    }
  });

  // Mutation to generate recommendations
  const recommendMutation = useMutation({
    mutationFn: async () => {
      const response = await api.post('/recommendations/recommend');
      return response.data;
    },
    onSuccess: () => {
      refetchJobs();
    }
  });

  // Mutation to update application status
  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string | number; status: string }) => {
      const response = await api.post(`/recommendations/update-status?recommendation_id=${id}`, {
        status
      });
      return response.data;
    },
    onSuccess: () => {
      refetchJobs();
    }
  });

  const handleAction = (job: any, route: string) => {
    localStorage.setItem('target_job', JSON.stringify(job));
    navigate(route);
  };

  const handleMoveStatus = (id: string | number, currentStatus: string, direction: 'forward' | 'backward') => {
    const statusOrder = STAGES.map(c => c.id);
    const currentIndex = statusOrder.indexOf(currentStatus);
    
    let newIndex = currentIndex;
    if (direction === 'forward' && currentIndex < statusOrder.length - 1) {
      newIndex += 1;
    } else if (direction === 'backward' && currentIndex > 0) {
      newIndex -= 1;
    }
    
    if (newIndex !== currentIndex) {
      updateStatusMutation.mutate({ id, status: statusOrder[newIndex] });
    }
  };

  const filteredJobs = jobList.filter(job => {
    const query = searchTerm.toLowerCase();
    return (
      job.job_title?.toLowerCase().includes(query) ||
      job.company?.toLowerCase().includes(query) ||
      job.required_skills?.some(s => s.toLowerCase().includes(query))
    );
  });

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Job Radar & Match</h1>
            <Badge variant="ai">REAL-TIME RADAR</Badge>
          </div>
          <p className="text-xs text-[#888888]">
            AI-matched job and internship opportunities aligned with your verified skill readiness score.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            onClick={() => recommendMutation.mutate()}
            isLoading={recommendMutation.isPending}
            rightIcon={<Sparkles className="w-3.5 h-3.5" />}
          >
            Scan New Openings
          </Button>
        </div>
      </div>

      {/* Filter & View Mode Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-80">
          <Input
            placeholder="Search roles, companies, or skills..."
            leftIcon={<Search className="w-3.5 h-3.5" />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-[#121212] rounded-vercel border border-white/[0.08] self-end">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-1 text-xs rounded-vercel-sm font-medium transition-all ${
              viewMode === 'grid' ? 'bg-white text-black font-semibold' : 'text-[#888888] hover:text-white'
            }`}
          >
            Radar View
          </button>
          <button
            onClick={() => setViewMode('kanban')}
            className={`px-3 py-1 text-xs rounded-vercel-sm font-medium transition-all ${
              viewMode === 'kanban' ? 'bg-white text-black font-semibold' : 'text-[#888888] hover:text-white'
            }`}
          >
            Pipeline Board
          </button>
        </div>
      </div>

      {/* Content View */}
      {isLoading ? (
        <LoadingState message="Scanning enterprise job boards..." />
      ) : filteredJobs.length === 0 ? (
        <Card className="p-12 text-center">
          <EmptyState
            icon={Compass}
            title="No Opportunities Discovered Yet"
            description="Run the AI Opportunity Scout to discover open positions calibrated for your technical profile."
            actionLabel="Scan Opportunities"
            onAction={() => recommendMutation.mutate()}
          />
        </Card>
      ) : viewMode === 'grid' ? (
        /* Grid / Radar View */
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredJobs.map((job) => {
            const score = typeof job.match_score === 'number' ? job.match_score : parseInt(String(job.match_score).replace('%', '')) || 85;

            return (
              <Card key={job.id} interactive className="p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-white tracking-tight leading-snug">
                        {job.job_title}
                      </h3>
                      <p className="text-xs text-[#888888] font-medium mt-0.5">{job.company}</p>
                    </div>
                    <Badge variant={score >= 80 ? 'success' : 'warning'}>
                      {score}% MATCH
                    </Badge>
                  </div>

                  <p className="text-xs text-[#a1a1a1] leading-relaxed line-clamp-3">
                    {job.match_explanation}
                  </p>

                  {/* Required Skills */}
                  {job.required_skills && job.required_skills.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {job.required_skills.slice(0, 4).map((s, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-[#888888] font-mono border border-white/[0.06]">
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Workflow Actions */}
                <div className="pt-3 border-t border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] font-mono text-[#666666]">STAGE: {job.status}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleMoveStatus(job.id, job.status, 'backward')}
                        className="p-1 rounded hover:bg-white/10 text-[#888888] hover:text-white"
                        title="Move back stage"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleMoveStatus(job.id, job.status, 'forward')}
                        className="p-1 rounded hover:bg-white/10 text-[#888888] hover:text-white"
                        title="Advance stage"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleAction(job, '/interview-coach')}
                      leftIcon={<MessageSquare className="w-3 h-3" />}
                    >
                      Mock Studio
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAction(job, '/doc-generator')}
                      leftIcon={<FileText className="w-3 h-3" />}
                    >
                      Cover Letter
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        /* Kanban Pipeline View */
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4">
          {STAGES.map((stage) => {
            const stageJobs = filteredJobs.filter(j => j.status === stage.id);

            return (
              <div key={stage.id} className="space-y-3 min-w-[240px]">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                  <span className="text-xs font-semibold text-white tracking-tight">{stage.label}</span>
                  <span className="text-[10px] font-mono text-[#666666] bg-white/[0.04] px-1.5 py-0.2 rounded">
                    {stageJobs.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {stageJobs.map((job) => (
                    <Card key={job.id} className="p-3.5 space-y-2.5">
                      <div>
                        <h4 className="text-xs font-semibold text-white truncate">{job.job_title}</h4>
                        <p className="text-[11px] text-[#888888] truncate">{job.company}</p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs">
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">{job.match_score}%</span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleMoveStatus(job.id, job.status, 'backward')}
                            className="p-1 rounded hover:bg-white/10 text-[#888888]"
                          >
                            <ChevronLeft className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleMoveStatus(job.id, job.status, 'forward')}
                            className="p-1 rounded hover:bg-white/10 text-[#888888]"
                          >
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default Recommendations;
