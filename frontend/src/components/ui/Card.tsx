import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  variant?: 'default' | 'elevated' | 'glass' | 'subtle';
}

export const Card: React.FC<CardProps> = ({
  children,
  interactive = false,
  variant = 'default',
  className = '',
  ...props
}) => {
  const variantStyles = {
    default: 'bg-[#0a0a0a] border border-white/[0.08]',
    elevated: 'bg-[#0e0e0e] border border-white/[0.12] shadow-elevated',
    glass: 'bg-[#0a0a0a]/80 backdrop-blur-md border border-white/[0.08]',
    subtle: 'bg-[#050505] border border-white/[0.05]',
  };

  const interactiveStyles = interactive
    ? 'hover:border-white/[0.2] hover:bg-[#111111] transition-all duration-200 cursor-pointer'
    : '';

  return (
    <div
      className={`rounded-vercel ${variantStyles[variant]} ${interactiveStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`p-5 pb-3 border-b border-white/[0.06] flex items-center justify-between gap-3 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <h3 className={`text-sm font-semibold text-white tracking-tight ${className}`} {...props}>
      {children}
    </h3>
  );
};

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <p className={`text-xs text-[#888888] leading-relaxed mt-0.5 ${className}`} {...props}>
      {children}
    </p>
  );
};

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`p-5 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`p-4 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3 bg-white/[0.01] rounded-b-vercel ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;
