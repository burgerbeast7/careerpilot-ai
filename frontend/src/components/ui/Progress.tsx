import React from 'react';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: 'default' | 'ai' | 'success' | 'warning' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = 'default',
  size = 'md',
  showLabel = false,
  className = '',
  ...props
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const sizeStyles = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  const variantGradients = {
    default: 'bg-white',
    ai: 'bg-gradient-to-r from-[#0070F3] to-[#50E3C2]',
    purple: 'bg-gradient-to-r from-[#0070F3] to-[#7928CA]',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
  };

  return (
    <div className={`w-full space-y-1.5 ${className}`} {...props}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs font-mono text-[#888888]">
          <span>Progress</span>
          <span className="text-white font-medium">{percentage}%</span>
        </div>
      )}
      <div className={`w-full bg-white/[0.06] rounded-full overflow-hidden ${sizeStyles[size]}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${variantGradients[variant]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default Progress;
