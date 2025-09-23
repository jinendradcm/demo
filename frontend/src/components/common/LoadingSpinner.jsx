// src/components/common/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = ({ size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    medium: 'h-8 w-8',
    large: 'h-12 w-12'
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      {/* Mosaic-inspired Loading Animation */}
      <div className="relative">
        {/* Mosaic Grid Base */}
        <div className={`relative ${sizeClasses[size]} grid grid-cols-2 grid-rows-2 gap-1`}>
          {/* Four colored squares with mosaic colors */}
          <div 
            className="bg-[#158ea7] rounded-sm animate-pulse"
            style={{ animationDelay: '0s' }}
          ></div>
          <div 
            className="bg-[#1bb4d4] rounded-sm animate-pulse"
            style={{ animationDelay: '0.1s' }}
          ></div>
          <div 
            className="bg-[#3cc9e6] rounded-sm animate-pulse"
            style={{ animationDelay: '0.2s' }}
          ></div>
          <div 
            className="bg-[#69d6ec] rounded-sm animate-pulse"
            style={{ animationDelay: '0.3s' }}
          ></div>
        </div>
        
        {/* Rotating border effect */}
        <div 
          className={`absolute inset-0 ${sizeClasses[size]} animate-spin rounded-full border-2 border-transparent border-t-[#158ea7]`}
        ></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;