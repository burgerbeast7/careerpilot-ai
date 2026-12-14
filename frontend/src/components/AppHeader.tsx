import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Menu, Sparkles, ChevronRight } from 'lucide-react';
import Button from './ui/Button';

interface AppHeaderProps {
  onOpenMobile: () => void;
}

const ROUTE_NAMES: Record<string, { title: string; category: string }> = {
  '/dashboard': { title: 'Overview & Readiness', category: 'Dashboard' },
  '/resume-analyzer': { title: 'Resume Intelligence & ATS', category: 'Career Intelligence' },
  '/skill-gap': { title: 'Skill Gap & Target Matrix', category: 'Career Intelligence' },
  '/roadmap': { title: 'Quantum Career Roadmap', category: 'Career Intelligence' },
  '/recommendations': { title: 'Job Radar & Match', category: 'Opportunities' },
  '/interview-coach': { title: 'AI Mock Interview Studio', category: 'Opportunities' },
  '/doc-generator': { title: 'Document Generator', category: 'Opportunities' },
  '/copilot': { title: 'Career Copilot Strategist', category: 'AI Intelligence' },
  '/profile': { title: 'Profile & Candidate DNA', category: 'Account' },
  '/settings': { title: 'System & Preferences', category: 'Account' },
};

export const AppHeader: React.FC<AppHeaderProps> = ({ onOpenMobile }) => {
  const location = useLocation();
  const currentRoute = ROUTE_NAMES[location.pathname] || { title: 'Console', category: 'CareerPilot AI' };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#000000]/80 backdrop-blur-md border-b border-white/[0.08] px-4 sm:px-6 flex items-center justify-between">
      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-vercel-sm text-[#888888] hover:text-white hover:bg-white/[0.06]"
          aria-label="Open Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#666666] hidden sm:inline">{currentRoute.category}</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#444444] hidden sm:inline" />
          <span className="font-semibold text-white tracking-tight">{currentRoute.title}</span>
        </div>
      </div>

      {/* Right: Live Telemetry & Quick Action */}
      <div className="flex items-center gap-3">
        {/* Live Engine Status */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-mono text-[#888888]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>ORCHESTRATOR ONLINE</span>
        </div>

        {/* Quick Copilot Launcher */}
        <Link to="/copilot">
          <Button
            variant="ai"
            size="sm"
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
          >
            <span className="hidden sm:inline">Ask Copilot</span>
            <span className="sm:hidden">Copilot</span>
          </Button>
        </Link>
      </div>
    </header>
  );
};

export default AppHeader;
