import React from 'react';

const PageLoader = ({ fullScreen = true, text = "Loading..." }) => {
  // Replicating the segmented blue circular spinner from the reference image
  // using SVG stroke-dasharray to create distinct rounded segments.
  
  const content = (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 drop-shadow-lg">
        {/* Animated segmented ring */}
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full animate-spin [animation-duration:1.5s]"
          style={{ filter: "drop-shadow(0px 8px 16px rgba(59, 130, 246, 0.3))" }}
        >
          {/* 
            Segments design: 
            Path 1: Long arc
            Path 2: Medium arc
            Path 3: Dot/Small arc
          */}
          <path 
            d="M 50 10 A 40 40 0 1 1 10 50" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="12" 
            strokeLinecap="round" 
            className="text-brand-600"
          />
          <path 
            d="M 12 35 A 40 40 0 0 1 25 15" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="12" 
            strokeLinecap="round" 
            className="text-brand-500"
          />
          <circle 
            cx="25" 
            cy="15" 
            r="0.1" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="12" 
            strokeLinecap="round" 
            className="text-brand-400"
          />
        </svg>

        {/* Inner pulsing core (optional, adds modern touch) */}
        <div className="absolute inset-0 m-auto w-4 h-4 rounded-full bg-brand-500 opacity-20 animate-ping" />
      </div>
      
      {/* Loading text with matching gradient */}
      {text && (
        <p className="text-sm sm:text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600 animate-pulse tracking-wide">
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 min-h-screen bg-slate-50/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-in fade-in duration-300">
        {content}
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[400px] flex items-center justify-center">
      {content}
    </div>
  );
};

export default PageLoader;
