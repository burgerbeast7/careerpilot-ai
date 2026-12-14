import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'ai';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 select-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'h-8 px-3 text-xs rounded-vercel-sm gap-1.5',
    md: 'h-9 px-4 text-xs font-semibold rounded-vercel gap-2',
    lg: 'h-11 px-5 text-sm font-semibold rounded-vercel-md gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-white text-black hover:bg-[#eaeaea] active:bg-[#d4d4d4] focus:ring-white border border-transparent shadow-sm',
    secondary: 'bg-[#141414] text-white hover:bg-[#1f1f1f] active:bg-[#292929] border border-white/10 focus:ring-white/20',
    outline: 'bg-transparent text-[#ededed] hover:bg-white/5 active:bg-white/10 border border-white/15 focus:ring-white/20',
    ghost: 'bg-transparent text-[#a1a1a1] hover:text-white hover:bg-white/5 active:bg-white/10 border border-transparent focus:ring-white/10',
    danger: 'bg-red-500/10 text-red-400 hover:bg-red-500/20 active:bg-red-500/30 border border-red-500/20 focus:ring-red-500/30',
    ai: 'bg-gradient-to-r from-[#0070F3] to-[#7928CA] text-white hover:opacity-90 active:opacity-80 border border-white/10 shadow-ai-glow focus:ring-blue-500',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : (
        leftIcon && <span className="flex-shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </button>
  );
};

export default Button;
