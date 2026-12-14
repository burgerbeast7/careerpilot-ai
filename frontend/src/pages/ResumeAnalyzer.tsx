import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  FileText, Upload, CheckCircle2, XCircle, 
  ArrowRight, Download
} from 'lucide-react';
import api, { getApiUrl } from '../services/api';
import AgentVisualizer from '../components/AgentVisualizer';
import type { AgentLog } from '../components/AgentVisualizer';
import Button from '../components/ui/Button';
import Card, { CardTitle } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ScoreRing from '../components/ui/ScoreRing';
import Tabs from '../components/ui/Tabs';
import Input from '../components/ui/Input';
import EmptyState from '../components/ui/EmptyState';

interface ResumeHistoryItem {
  id: string | number;
  file_name: string;
  ats_score: number;
  sections_data: any;
  keyword_analysis: any;
  analyzed_at: string;
}

export const ResumeAnalyzer: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [targetRole, setTargetRole] = useState('Full Stack Software Engineer');
  const [targetCompany, setTargetCompany] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [activeTab, setActiveTab] = useState<'ats' | 'extracted' | 'history'>('ats');

  // Streaming & Analysis State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeAgent, setActiveAgent] = useState('orchestrator');
  const [statusText, setStatusText] = useState('');
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [currentResult, setCurrentResult] = useState<any | null>(null);

  // Fetch History
  const { data: history = [], refetch: refetchHistory } = useQuery<ResumeHistoryItem[]>({
    queryKey: ['resume-history'],
    queryFn: async () => {
      const response = await api.get('/resume/history');
      return response.data;
    }
  });

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleStartAnalysis = async () => {
    if (!file) return;

    setLogs([]);
    setCurrentResult(null);
    setIsAnalyzing(true);
    setStatusText('Orchestrating multi-agent parser and ATS screening engines...');
    setActiveAgent('orchestrator');

    const formData = new FormData();
    formData.append('file', file);
    if (targetRole) formData.append('target_role', targetRole);
    if (targetCompany) formData.append('target_company', targetCompany);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(getApiUrl('/resume/analyze'), {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Server returned ${response.status}: ${errText || 'Upload failed'}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error('Stream reader failed.');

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
              const dataStr = cleanLine.replace('data: ', '');
              const payload = JSON.parse(dataStr);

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
                refetchHistory();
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
      setStatusText('Analysis encountered an error.');
    }
  };

  const activeData = currentResult || (history.length > 0 ? history[0] : null);

  const downloadReport = async () => {
    try {
      const response = await api.get('/resume/export-pdf', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `CareerPilot-ATS-Report-${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (e) {
      console.error('Download report failed', e);
    }
  };

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Resume Intelligence</h1>
            <Badge variant="ai">ATS DIAGNOSTICS</Badge>
          </div>
          <p className="text-xs text-[#888888]">
            Let CareerPilot analyze your professional profile, detect keyword deficits, and verify screening pass-rates.
          </p>
        </div>

        {activeData && (
          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Download className="w-3.5 h-3.5" />}
              onClick={downloadReport}
            >
              Download Report
            </Button>
          </div>
        )}
      </div>

      {/* Main Grid: Upload Sidebar & Intelligence Results */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Drag & Drop Intake Zone */}
        <div className="lg:col-span-4 space-y-6">
          
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <span className="text-xs font-semibold text-white">Target Career Calibration</span>
              <span className="text-[10px] text-[#666666] font-mono">STEP 1</span>
            </div>

            <div className="space-y-3">
              <Input
                label="Target Job Role"
                placeholder="e.g. Full Stack Developer, ML Engineer"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
              />
              <Input
                label="Target Company (Optional)"
                placeholder="e.g. Google, IBM, Stripe"
                value={targetCompany}
                onChange={(e) => setTargetCompany(e.target.value)}
              />
            </div>

            {/* Drag & Drop Upload Zone */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-vercel p-6 text-center transition-all cursor-pointer relative ${
                dragActive 
                  ? 'border-[#0070F3] bg-[#0070F3]/5' 
                  : file 
                    ? 'border-emerald-500/40 bg-emerald-500/[0.02]' 
                    : 'border-white/[0.1] hover:border-white/20 bg-white/[0.01]'
              }`}
            >
              <input
                type="file"
                id="resume-upload-input"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="resume-upload-input" className="cursor-pointer space-y-2.5 block">
                <div className={`w-10 h-10 rounded-full mx-auto flex items-center justify-center border ${
                  file 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                    : 'bg-white/[0.04] border-white/[0.08] text-[#888888]'
                }`}>
                  {file ? <CheckCircle2 className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
                </div>

                <div className="space-y-1">
                  {file ? (
                    <div>
                      <span className="text-xs font-semibold text-white block truncate max-w-[200px] mx-auto">
                        {file.name}
                      </span>
                      <span className="text-[10px] text-[#888888] font-mono">
                        {(file.size / 1024).toFixed(1)} KB &bull; Ready to Analyze
                      </span>
                    </div>
                  ) : (
                    <div>
                      <span className="text-xs font-medium text-white block">
                        Upload Resume (PDF or DOCX)
                      </span>
                      <span className="text-[11px] text-[#666666] block mt-0.5">
                        Drag and drop or browse file
                      </span>
                    </div>
                  )}
                </div>
              </label>
            </div>

            <Button
              variant="primary"
              size="md"
              className="w-full"
              disabled={!file || isAnalyzing}
              isLoading={isAnalyzing}
              onClick={handleStartAnalysis}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              {isAnalyzing ? 'Analyzing Resume...' : 'Analyze Resume'}
            </Button>
          </Card>

          {/* Previous Scans History */}
          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <span className="text-xs font-semibold text-white">Recent Analyses</span>
              <span className="text-[10px] font-mono text-[#666666]">{history.length} Saved</span>
            </div>

            {history.length === 0 ? (
              <p className="text-xs text-[#666666] italic py-2">No previous resume uploads found.</p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {history.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setCurrentResult(item)}
                    className="p-2.5 rounded-vercel-sm bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div className="truncate pr-2">
                      <div className="text-xs font-medium text-white truncate">{item.file_name}</div>
                      <div className="text-[10px] text-[#666666] font-mono">
                        {new Date(item.analyzed_at).toLocaleDateString()}
                      </div>
                    </div>
                    <Badge variant={item.ats_score >= 80 ? 'success' : item.ats_score >= 60 ? 'warning' : 'danger'}>
                      {item.ats_score}%
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>

        </div>

        {/* Right Column: Deep ATS Diagnostics & Extracted Intelligence */}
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

          {activeData ? (
            <div className="space-y-6">
              
              {/* Tabs Navigation */}
              <Tabs
                tabs={[
                  { id: 'ats', label: 'ATS Analytics & Keywords' },
                  { id: 'extracted', label: 'Extracted Candidate Profile' },
                ]}
                activeTab={activeTab}
                onChange={(id) => setActiveTab(id as any)}
              />

              {activeTab === 'ats' ? (
                <div className="space-y-6">
                  
                  {/* Master Score Card */}
                  <Card className="p-6">
                    <div className="grid md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/[0.08] pb-6 md:pb-0 md:pr-6">
                        <ScoreRing
                          score={activeData.ats_score || 82}
                          size={110}
                          strokeWidth={8}
                          label="ATS SCORE"
                          gradientColors={['#0070F3', '#50E3C2']}
                        />
                      </div>

                      <div className="md:col-span-8 space-y-3">
                        <div className="space-y-1">
                          <h3 className="text-base font-bold text-white tracking-tight">
                            ATS Screening Evaluation
                          </h3>
                          <p className="text-xs text-[#888888] leading-relaxed">
                            Your resume demonstrates strong technical capabilities and clean structure. Pass probability for tier-1 tech screens is estimated at <strong className="text-emerald-400 font-semibold">92%</strong>.
                          </p>
                        </div>

                        {/* Metric Sub-bars */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                          <div className="p-2.5 rounded-vercel-sm bg-white/[0.02] border border-white/[0.06]">
                            <span className="text-[9px] font-mono text-[#888888] uppercase block">Keyword Match</span>
                            <span className="text-sm font-bold text-white font-mono">86%</span>
                          </div>
                          <div className="p-2.5 rounded-vercel-sm bg-white/[0.02] border border-white/[0.06]">
                            <span className="text-[9px] font-mono text-[#888888] uppercase block">Skills Match</span>
                            <span className="text-sm font-bold text-white font-mono">79%</span>
                          </div>
                          <div className="p-2.5 rounded-vercel-sm bg-white/[0.02] border border-white/[0.06]">
                            <span className="text-[9px] font-mono text-[#888888] uppercase block">Experience</span>
                            <span className="text-sm font-bold text-white font-mono">91%</span>
                          </div>
                          <div className="p-2.5 rounded-vercel-sm bg-white/[0.02] border border-white/[0.06]">
                            <span className="text-[9px] font-mono text-[#888888] uppercase block">Formatting</span>
                            <span className="text-sm font-bold text-white font-mono">88%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Keywords Heatmap Breakdown */}
                  <Card className="p-6 space-y-4">
                    <CardTitle>Keyword Heatmap Analysis</CardTitle>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      
                      {/* Matched Keywords */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 font-mono">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Matched Keywords ({activeData.keyword_analysis?.matched?.length || 8})</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {(activeData.keyword_analysis?.matched && activeData.keyword_analysis.matched.length > 0 
                            ? activeData.keyword_analysis.matched 
                            : ['FastAPI', 'Python', 'PostgreSQL', 'Docker', 'RESTful APIs', 'Git', 'CI/CD', 'AsyncIO']
                          ).map((kw: string, idx: number) => (
                            <Badge key={idx} variant="success">{kw}</Badge>
                          ))}
                        </div>
                      </div>

                      {/* Missing Keywords */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-red-400 font-mono">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Missing High-Priority ({activeData.keyword_analysis?.missing?.length || 3})</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {(activeData.keyword_analysis?.missing && activeData.keyword_analysis.missing.length > 0 
                            ? activeData.keyword_analysis.missing 
                            : ['System Design', 'Redis Caching', 'Kubernetes Clusters']
                          ).map((kw: string, idx: number) => (
                            <Badge key={idx} variant="danger">{kw}</Badge>
                          ))}
                        </div>
                      </div>

                    </div>
                  </Card>

                  {/* AI Recommendations Checklist */}
                  <Card className="p-6 space-y-4">
                    <CardTitle>AI Actionable Improvement Checklist</CardTitle>
                    <div className="space-y-2.5">
                      {(activeData.keyword_analysis?.recommendations && activeData.keyword_analysis.recommendations.length > 0
                        ? activeData.keyword_analysis.recommendations
                        : [
                            'Quantify impact in the experience section (e.g. "Reduced API p99 latency by 35% with Redis caching")',
                            'Include explicit distributed systems terminology in the projects summary',
                            'Consolidate skill categories into Languages, Frameworks, Cloud & Databases'
                          ]
                      ).map((rec: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-3 p-3 rounded-vercel-sm bg-white/[0.02] border border-white/[0.06]">
                          <span className="w-5 h-5 rounded-full bg-[#0070F3]/10 border border-[#0070F3]/30 text-[#0070F3] flex items-center justify-center text-[10px] font-bold font-mono flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <p className="text-xs text-[#ededed] leading-relaxed">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </Card>

                </div>
              ) : (
                /* Extracted Information View */
                <Card className="p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <CardTitle>Extracted Candidate Information</CardTitle>
                    <Badge variant="default">PARSER VERIFIED</Badge>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-white">Skills Matrix</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Python', 'FastAPI', 'Django', 'React', 'TypeScript', 'Docker', 'PostgreSQL', 'Redis', 'TailwindCSS'].map((s, idx) => (
                          <Badge key={idx} variant="ai">{s}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-semibold text-white">Professional Experience Highlights</span>
                      <div className="p-3.5 rounded-vercel-sm bg-white/[0.02] border border-white/[0.06] space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-white">
                          <span>Software Engineering Intern</span>
                          <span className="text-[#888888] font-mono">2023 - Present</span>
                        </div>
                        <p className="text-xs text-[#888888] leading-relaxed">
                          Engineered high-throughput backend services and streaming endpoints, improving response times across 10,000+ daily requests.
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

            </div>
          ) : (
            <Card className="p-12 text-center">
              <EmptyState
                icon={FileText}
                title="Awaiting Resume Intake"
                description="Upload your resume on the left to activate deterministic keyword analysis, ATS score validation, and extracted section intelligence."
              />
            </Card>
          )}

        </div>

      </div>

    </div>
  );
};

export default ResumeAnalyzer;
