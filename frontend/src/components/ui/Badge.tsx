import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'ai' | 'info' | 'outline';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
  ...props
}) => {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[11px] rounded-md font-medium tracking-wide',
    md: 'px-2.5 py-1 text-xs rounded-vercel-sm font-medium',
  };

  const variantStyles = {
    default: 'bg-white/[0.06] text-[#a1a1a1] border border-white/[0.08]',
    outline: 'bg-transparent text-[#888888] border border-white/[0.12]',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    danger: 'bg-red-500/10 text-red-400 border border-red-500/20',
    ai: 'bg-blue-500/10 text-[#0070F3] border border-blue-500/20 font-mono',
    info: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 leading-none select-none ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
