import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = '', disabled, rows = 4, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="block text-xs font-medium text-[#a1a1a1]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          rows={rows}
          disabled={disabled}
          className={`w-full p-3 text-xs bg-[#0a0a0a] text-white placeholder-[#555555] rounded-vercel border transition-colors duration-150 focus:outline-none focus:ring-1 resize-y ${
            error
              ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
              : 'border-white/[0.1] focus:border-white/30 focus:ring-white/10'
          } ${
            disabled ? 'opacity-50 cursor-not-allowed bg-[#050505]' : 'hover:border-white/[0.18]'
          } ${className}`}
          {...props}
        />
        {error ? (
          <p className="text-[11px] text-red-400 font-medium">{error}</p>
        ) : helperText ? (
          <p className="text-[11px] text-[#666666]">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
export default Textarea;
