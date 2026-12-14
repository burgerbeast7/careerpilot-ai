import React, { useState } from 'react';
import { 
  Briefcase, Building2, MapPin, DollarSign, 
  Sparkles, FileText
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface JobOpportunity {
  id: string;
  company: string;
  role: string;
  location: string;
  salary: string;
  matchScore: number;
  tags: string[];
  status: 'Matched' | 'Generated' | 'Applied';
}

const JOBS_DATA: JobOpportunity[] = [
  {
    id: '1',
    company: 'IBM watsonx Labs',
    role: 'AI Systems Software Engineer',
    location: 'Armonk, NY (Hybrid)',
    salary: '$160k - $205k',
    matchScore: 96,
    tags: ['FastAPI', 'PyTorch', 'Vector Search', 'RAG'],
    status: 'Matched',
  },
  {
    id: '2',
    company: 'Stripe Infrastructure',
    role: 'Distributed Systems Engineer',
    location: 'San Francisco, CA (Remote)',
    salary: '$175k - $225k',
    matchScore: 94,
    tags: ['Go', 'Raft', 'Kubernetes', 'PostgreSQL'],
    status: 'Generated',
  },
  {
    id: '3',
    company: 'Google Cloud Platform',
    role: 'Cloud Native Solutions Architect',
    location: 'Sunnyvale, CA (Hybrid)',
    salary: '$170k - $215k',
    matchScore: 91,
    tags: ['GCP', 'Terraform', 'TypeScript', 'Docker'],
    status: 'Matched',
  }
];

export const JobMatchScene: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<JobOpportunity>(JOBS_DATA[0]);

  return (
    <section
      id="engine"
      className="relative min-h-screen flex items-center justify-center py-24 px-4 sm:px-6 border-t border-white/5 bg-black/40 overflow-hidden"
    >
      {/* Background Radial Flare */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-ibm-blue/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Scene Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-xs font-mono text-amber-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>SCENE VI • THE OPPORTUNITY ENGINE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Autonomous Opportunity Radar.
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            Our placement agents scout matching opportunities, compute compatibility scores, and instantly synthesize tailored cover letters and cold email outreach.
          </p>
        </div>

        {/* Job Cards Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Job Cards List */}
          <div className="lg:col-span-7 space-y-4">
            {JOBS_DATA.map((job) => {
              const isSelected = selectedJob.id === job.id;

              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'glass-card border-ibm-cyan shadow-[0_0_25px_rgba(0,240,255,0.25)] bg-gradient-to-r from-ibm-blue/10 to-transparent'
                      : 'bg-black/50 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                        <Building2 className="w-3.5 h-3.5 text-ibm-cyan" />
                        <span>{job.company}</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white mt-1">{job.role}</h4>
                      
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mt-2 font-mono">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-gray-500" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1 text-emerald-400 font-bold">
                          <DollarSign className="w-3 h-3" />
                          {job.salary}
                        </span>
                      </div>
                    </div>

                    {/* Match Score Gauge */}
                    <div className="flex sm:flex-col items-center justify-between sm:justify-center border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-5">
                      <span className="text-2xl font-extrabold text-ibm-cyan font-mono">{job.matchScore}%</span>
                      <span className="text-[9px] text-gray-400 font-mono">MATCH SCORE</span>
                    </div>
                  </div>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/5">
                    {job.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-300 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Instant Document Generation Preview */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl border-white/10 p-6 shadow-glass space-y-5">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-ibm-cyan" />
                  <span className="text-xs font-bold text-white font-mono uppercase">
                    TAILORED OUTREACH FOR {selectedJob.company.split(' ')[0]}
                  </span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono">SYNTHESIZED</span>
              </div>

              {/* Cover Letter Snippet */}
              <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2 font-mono text-xs">
                <div className="text-gray-400 text-[10px]">// Subject: Application for {selectedJob.role}</div>
                <p className="text-gray-300 text-[11px] leading-relaxed">
                  &ldquo;Dear {selectedJob.company} Engineering Team,<br/><br/>
                  I am writing to express my strong interest in the {selectedJob.role} role. Having architected distributed pipelines with {selectedJob.tags.slice(0, 2).join(' and ')}, I recently improved microservice throughput by 42% and would love to bring this experience to {selectedJob.company}.&rdquo;
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <Link
                  to="/signup"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-ibm-blue to-ibm-purple text-white shadow-glow-purple hover:scale-[1.02] transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Apply With AI Auto-Generated Cover Letter
                </Link>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default JobMatchScene;
