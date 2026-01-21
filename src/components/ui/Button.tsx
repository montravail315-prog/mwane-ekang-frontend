import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({
  children,
  isLoading = false,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'w-full flex justify-center items-center font-bold transition-all duration-200 transform';
  
  const variants = {
    primary: 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-2 border-indigo-500/30 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] glass focus:ring-4 focus:ring-indigo-200 focus:outline-none focus:ring-offset-2',
    secondary: 'bg-white/70 backdrop-blur-md text-indigo-700 border-2 border-indigo-200/50 shadow-md hover:bg-white/90 hover:shadow-lg hover:-translate-y-0.5 glass focus:ring-4 focus:ring-indigo-100 focus:outline-none focus:ring-offset-2',
    outline: 'bg-transparent text-indigo-600 border-2 border-indigo-300/50 hover:bg-indigo-50/50 hover:border-indigo-400 hover:shadow-md glass focus:ring-4 focus:ring-indigo-100 focus:outline-none focus:ring-offset-2',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs rounded-xl min-h-[44px] min-w-[44px]', // WCAG minimum touch target
    md: 'px-6 py-3 text-sm rounded-2xl min-h-[48px] min-w-[48px]', // Enhanced touch target
    lg: 'px-8 py-4 text-lg rounded-3xl min-h-[56px] min-w-[56px]', // Large touch target
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${
        (disabled || isLoading) ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : null}
      {children}
    </button>
  );
}
