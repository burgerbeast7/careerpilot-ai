import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, ShieldCheck, Cpu, 
  Lock, Bot
} from 'lucide-react';

export const CtaScene: React.FC = () => {
  return (
    <section className="relative pt-24 pb-12 px-4 sm:px-6 border-t border-white/10 bg-black overflow-hidden">
      {/* Radiant Horizon Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-32 bg-gradient-to-b from-ibm-blue/20 via-ibm-cyan/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-ibm-cyan to-transparent shadow-[0_0_20px_#00f0ff]" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Main Awakening Callout */}
        <div className="max-w-4xl mx-auto text-center space-y-6 py-12">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-gray-300">
            <Sparkles className="w-3.5 h-3.5 text-ibm-cyan" />
            <span>THE FUTURE OF CAREER ACCELERATION</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Your Career Velocity{' '}
            <span className="bg-gradient-to-r from-ibm-cyan via-white to-ibm-purple bg-clip-text text-transparent">
              Starts Now.
            </span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
            Join thousands of ambitious students and engineers securing tier-1 tech placements with CareerPilot AI.
          </p>

          {/* Primary Action Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/signup"
              className="relative group overflow-hidden flex items-center justify-center gap-2.5 px-10 py-4 rounded-2xl font-extrabold text-sm sm:text-base bg-gradient-to-r from-ibm-blue via-ibm-purple to-ibm-cyan text-white shadow-[0_0_40px_rgba(0,240,255,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(138,63,252,0.6)] w-full sm:w-auto"
            >
              <span>Launch Mission Console</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>

            <Link
              to="/login"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-sm glass-card text-gray-300 border-white/10 hover:text-white hover:border-white/20 transition-all w-full sm:w-auto"
            >
              <span>Sign In</span>
            </Link>
          </div>

          {/* Trust & Security Verification Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-12 max-w-3xl mx-auto border-t border-white/5 text-xs text-gray-400 font-mono">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-ibm-cyan" />
              <span>AES-256 Privacy Encrypted</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Cpu className="w-4 h-4 text-ibm-purple" />
              <span>watsonx & Gemini Pro AI</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>Zero Document Retention Policy</span>
            </div>
          </div>

        </div>

        {/* Master Cinematic Footer */}
        <footer className="pt-16 pb-8 border-t border-white/10 mt-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-500">
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-ibm-blue to-ibm-purple p-[1px]">
                <div className="w-full h-full bg-black rounded-[7px] flex items-center justify-center">
                  <Bot className="w-4 h-4 text-ibm-cyan" />
                </div>
              </div>
              <div>
                <span className="font-bold text-gray-300">CareerPilot AI</span>
                <span className="block text-[10px] text-gray-500 font-mono">
                  CREATED BY KUNAL CHAUHAN
                </span>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p>&copy; {new Date().getFullYear()} CareerPilot AI Enterprise. All rights reserved.</p>
              <div className="flex items-center justify-center md:justify-end gap-4 mt-1 text-[11px]">
                <Link to="/login" className="hover:text-gray-300 transition">Mission Control</Link>
                <Link to="/signup" className="hover:text-gray-300 transition">Get Started</Link>
                <a href="#genesis" className="hover:text-gray-300 transition">Back to Top &uarr;</a>
              </div>
            </div>

          </div>
        </footer>

      </div>
    </section>
  );
};

export default CtaScene;
