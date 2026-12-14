import React from 'react';
import { Loader2 } from 'lucide-react';

export interface LoadingStateProps {
  message?: string;
  submessage?: string;
  className?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading intelligence...',
  submessage = 'Synchronizing with CareerPilot AI engines',
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center p-12 text-center space-y-3 ${className}`}>
      <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-white animate-spin flex items-center justify-center">
        <Loader2 className="w-4 h-4 text-white opacity-0" />
      </div>
      <div className="space-y-0.5">
        <span className="text-xs font-semibold text-white tracking-tight">{message}</span>
        {submessage && (
          <p className="text-[11px] font-mono text-[#666666]">{submessage}</p>
        )}
      </div>
    </div>
  );
};

export default LoadingState;
