// src/components/common/LoadingSpinner.jsx
import React from "react";

const LoadingSpinner = ({ size = "medium", className = "" }) => {
  const sizeClasses = {
    small: "w-14 h-10",
    medium: "w-20 h-14",
    large: "w-28 h-20",
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div className={`relative ${sizeClasses[size]} perspective`}>
        {/* Envelope base */}
        <div className="absolute inset-0 bg-white border border-gray-300 shadow-lg rounded-sm overflow-hidden">
          {/* Inner letter (slides up when opening) */}
          <div className="absolute inset-x-1 top-1 h-[85%] bg-gray-100 border border-gray-200 rounded-sm animate-mail-paper"></div>
        </div>

        {/* Envelope flap */}
        <div
          className="absolute inset-x-0 top-0 h-1/2 bg-[#e63946] border-b border-gray-400 origin-top animate-mail-flap"
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
        ></div>

        {/* Envelope side triangles (bottom corners for realism) */}
        <div
          className="absolute left-0 bottom-0 w-1/2 h-1/2 bg-[#f1f1f1] border-r border-gray-300"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        ></div>
        <div
          className="absolute right-0 bottom-0 w-1/2 h-1/2 bg-[#f1f1f1] border-l border-gray-300"
          style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
        ></div>
      </div>

      {/* Tailwind keyframes */}
      <style jsx>{`
        @keyframes mailFlap {
          0%,
          100% {
            transform: rotateX(0deg);
          }
          50% {
            transform: rotateX(180deg);
          }
        }

        @keyframes mailPaper {
          0%,
          100% {
            transform: translateY(40%) scaleY(0.9);
            opacity: 0.6;
          }
          50% {
            transform: translateY(0%) scaleY(1);
            opacity: 1;
          }
        }

        .animate-mail-flap {
          animation: mailFlap 2.5s infinite ease-in-out;
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }

        .animate-mail-paper {
          animation: mailPaper 2.5s infinite ease-in-out;
        }

        .perspective {
          perspective: 800px;
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
