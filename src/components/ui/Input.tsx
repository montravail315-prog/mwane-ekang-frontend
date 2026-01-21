import React, { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 ml-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-5 py-4 bg-white/60 backdrop-blur-lg border-2 border-white/40 rounded-2xl 
            text-base font-semibold text-slate-800 transition-all duration-200 outline-none placeholder:text-slate-400
            focus:bg-white/80 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-100/40 focus:shadow-lg focus:shadow-indigo-100/30
            hover:bg-white/70 hover:border-white/60
            ${error ? 'border-rose-400/60 bg-rose-50/40 focus:border-rose-400 focus:ring-rose-100/40' : ''} 
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-2 ml-2 text-sm font-bold text-rose-500 animate-in fade-in slide-in-from-top-1">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
