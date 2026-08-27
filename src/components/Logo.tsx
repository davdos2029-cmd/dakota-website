import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light' | 'white' | 'monochrome';
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ 
  variant = 'dark', 
  className = '', 
  showTagline = true,
  size = 'md'
}) => {
  const isLight = variant === 'light' || variant === 'white';
  
  const sizeClasses = {
    sm: 'h-8 text-sm',
    md: 'h-10 text-base',
    lg: 'h-14 text-xl'
  };

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`} id="dpr-logo">
      {/* Custom Vector Icon: Dakota Prairie Wheat & Horizon Architecture Monogram */}
      <div className={`relative flex items-center justify-center rounded-lg shadow-sm ${
        isLight ? 'bg-amber-500/20 border border-amber-400/40 text-amber-400' : 'bg-[#0F2C59] text-amber-400 border border-[#163A6E]'
      } ${iconSizes[size]}`}>
        <svg 
          viewBox="0 0 48 48" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-4/5 h-4/5"
        >
          {/* Prairie Horizon Lines */}
          <path d="M4 36H44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.4" />
          <path d="M8 41H40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.25" />
          
          {/* Architectural Modern Gable / Mountainous Prairie Peak */}
          <path 
            d="M24 7L39 33H9L24 7Z" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinejoin="round" 
          />
          
          {/* Golden Wheat Stalk / Sunburst Accent */}
          <path 
            d="M24 16V33M24 19L28 16M24 23L20 20M24 27L28 24M24 31L20 28" 
            stroke="#D97706" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
          />
          <circle cx="24" cy="11" r="2.5" fill="#D97706" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center tracking-wider font-extrabold leading-tight">
          <span className={`font-brand-display ${isLight ? 'text-white' : 'text-[#0F2C59]'} ${size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-lg'}`}>
            DAKOTA PLAINS
          </span>
          <span className="ml-1.5 font-sans font-bold text-amber-600 dark:text-amber-400 tracking-widest text-xs uppercase px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
            REALTY
          </span>
        </div>
        {showTagline && (
          <span className={`text-[10px] tracking-[0.16em] uppercase font-medium ${isLight ? 'text-slate-300' : 'text-slate-500'}`}>
            There is nothing plain about us
          </span>
        )}
      </div>
    </div>
  );
};
