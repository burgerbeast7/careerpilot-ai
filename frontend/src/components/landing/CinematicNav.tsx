import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Sparkles, ChevronRight, Activity } from 'lucide-react';

export const CinematicNav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('genesis');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Determine active section based on scroll position
      const sections = ['genesis', 'scan', 'matrix', 'trajectory', 'simulator', 'engine'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'genesis', label: 'I • Genesis' },
    { id: 'scan', label: 'II • Scanner' },
    { id: 'matrix', label: 'III • Matrix' },
    { id: 'trajectory', label: 'IV • Trajectory' },
    { id: 'simulator', label: 'V • Simulator' },
    { id: 'engine', label: 'VI • Match Engine' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className={`flex items-center justify-between px-5 py-2.5 rounded-2xl transition-all duration-500 ${
            scrolled
              ? 'glass-panel border-white/10 bg-black/75 shadow-[0_8px_32px_rgba(0,0,0,0.8)] backdrop-blur-xl'
              : 'bg-transparent border border-transparent'
          }`}
        >
          {/* Logo & Creator Monogram */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-ibm-blue via-ibm-purple to-ibm-cyan p-[1px] shadow-glow-blue transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-black/90 rounded-[11px] flex items-center justify-center">
                <Bot className="w-4 h-4 text-ibm-cyan animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm sm:text-base tracking-wider text-white">
                  CAREERPILOT
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-ibm-blue/20 text-ibm-cyan font-mono border border-ibm-blue/30">
                  AI
                </span>
              </div>
              <span className="text-[8px] text-gray-500 font-mono tracking-widest uppercase">
                BY KUNAL CHAUHAN
              </span>
            </div>
          </Link>

          {/* Desktop Cinematic Scene Navigation */}
          <nav className="hidden lg:flex items-center gap-1 glass-card px-3 py-1 rounded-full border-white/5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-ibm-blue/30 to-ibm-purple/30 text-white border border-ibm-cyan/30 shadow-[0_0_12px_rgba(0,240,255,0.2)]'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Status Indicator & Actions */}
          <div className="flex items-center gap-3">
            {/* Live Telemetry Pill */}
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <Activity className="w-3 h-3" />
              <span>CORE: ACTIVE</span>
            </div>

            <Link
              to="/login"
              className="text-xs font-semibold text-gray-300 hover:text-white px-3 py-1.5 transition-colors"
            >
              Sign In
            </Link>

            <Link
              to="/signup"
              className="relative group overflow-hidden text-xs font-bold px-4 py-2 rounded-xl bg-gradient-to-r from-ibm-blue via-ibm-purple to-ibm-cyan text-white shadow-glow-purple transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Launch Console
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default CinematicNav;
