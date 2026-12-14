import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, FileText, Award, Map, 
  MessageSquare, Briefcase, Compass, Sparkles, 
  User, Settings, LogOut, ChevronLeft, ChevronRight,
  Bot
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: LucideIcon;
  isAi?: boolean;
}

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isActive = (path: string) => {
    if (path === '/dashboard' && location.pathname === '/dashboard') return true;
    if (path !== '/dashboard' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navGroups: Array<{ title: string; items: NavItem[] }> = [
    {
      title: 'OVERVIEW',
      items: [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      title: 'CAREER INTELLIGENCE',
      items: [
        { name: 'Resume Intelligence', path: '/resume-analyzer', icon: FileText },
        { name: 'Skill Gap Matrix', path: '/skill-gap', icon: Award },
        { name: 'Career Roadmap', path: '/roadmap', icon: Map },
      ],
    },
    {
      title: 'OPPORTUNITIES',
      items: [
        { name: 'Job Radar & Match', path: '/recommendations', icon: Compass },
        { name: 'AI Interview Studio', path: '/interview-coach', icon: MessageSquare },
        { name: 'Document Generator', path: '/doc-generator', icon: Briefcase },
      ],
    },
    {
      title: 'AI STRATEGIST',
      items: [
        { name: 'Career Copilot', path: '/copilot', icon: Sparkles, isAi: true },
      ],
    },
    {
      title: 'ACCOUNT',
      items: [
        { name: 'Profile & Readiness', path: '/profile', icon: User },
        { name: 'Settings', path: '/settings', icon: Settings },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[#050505] border-r border-white/[0.08] transition-all duration-200 ease-in-out ${
          isCollapsed ? 'w-20' : 'w-64'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 border-b border-white/[0.08] flex items-center justify-between">
          <Link
            to="/dashboard"
            onClick={onCloseMobile}
            className="flex items-center gap-3 group overflow-hidden"
          >
            <div className="w-8 h-8 rounded-vercel-sm bg-white text-black flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
              <Bot className="w-4.5 h-4.5 text-black" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col truncate">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm text-white tracking-tight">CareerPilot</span>
                  <span className="text-[10px] px-1 py-0.2 rounded bg-white/[0.08] text-[#a1a1a1] font-mono border border-white/[0.06]">AI</span>
                </div>
                <span className="text-[9px] text-[#666666] font-mono truncate">
                  ENTERPRISE COPILOT
                </span>
              </div>
            )}
          </Link>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex items-center justify-center w-6 h-6 rounded-md hover:bg-white/[0.06] text-[#666666] hover:text-white transition-colors"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              {!isCollapsed && (
                <div className="px-3 pb-1.5 text-[10px] font-bold text-[#555555] font-mono tracking-wider">
                  {group.title}
                </div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onCloseMobile}
                    className={`flex items-center gap-3 px-3 py-2 rounded-vercel-sm text-xs font-medium transition-all duration-150 relative group ${
                      active
                        ? item.isAi
                          ? 'bg-gradient-to-r from-blue-500/15 to-purple-500/15 text-white border border-blue-500/30'
                          : 'bg-white/[0.08] text-white border border-white/[0.12] font-semibold'
                        : 'text-[#888888] hover:text-[#ededed] hover:bg-white/[0.04] border border-transparent'
                    }`}
                    title={isCollapsed ? item.name : undefined}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${
                      active 
                        ? item.isAi ? 'text-[#0070F3]' : 'text-white' 
                        : item.isAi ? 'text-[#0070F3]' : 'text-[#888888] group-hover:text-white'
                    }`} />
                    
                    {!isCollapsed && (
                      <span className="truncate flex-1">{item.name}</span>
                    )}

                    {!isCollapsed && item.isAi && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-blue-500/20 text-[#0070F3] font-mono border border-blue-500/30">
                        AI
                      </span>
                    )}

                    {active && (
                      <div className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-white rounded-r-full" />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* User Footer Profile */}
        <div className="p-3 border-t border-white/[0.08] space-y-2 bg-[#080808]">
          <div className={`flex items-center gap-2.5 p-2 rounded-vercel bg-white/[0.03] border border-white/[0.06] ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#0070F3] to-[#7928CA] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user?.full_name?.charAt(0).toUpperCase() || 'U'}
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-white truncate leading-tight">
                  {user?.full_name || 'Candidate'}
                </div>
                <div className="text-[10px] text-[#666666] font-mono truncate">
                  {user?.email || 'Active Session'}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={logout}
            className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-vercel-sm text-xs text-[#888888] hover:text-red-400 hover:bg-red-500/10 transition-colors ${
              isCollapsed ? 'justify-center' : ''
            }`}
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5 flex-shrink-0" />
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
