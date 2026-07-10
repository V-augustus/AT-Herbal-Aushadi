'use client';
// src/components/ui/MortarLoader.tsx

export function MortarLoader() {
  return (
    <div className="flex items-center justify-center gap-2">
      <div className="relative w-10 h-10">
        <svg viewBox="0 0 60 55" className="w-full h-full">
          {/* Bowl */}
          <ellipse cx="30" cy="48" rx="28" ry="7" fill="#4a7c4a" />
          <path d="M 5 32 Q 5 50 30 50 Q 55 50 55 32" fill="#2d5a2d" />
          <path d="M 9 32 Q 9 46 30 46 Q 51 46 51 32" fill="#3a6e3a" />
          {/* Pestle — animated via inline style */}
          <g style={{ transformOrigin: '30px 33px', animation: 'grind 1.2s ease-in-out infinite' }}>
            <rect x="28" y="5" width="4" height="28" rx="2" fill="#8B7355" />
            <ellipse cx="30" cy="33" rx="9" ry="7" fill="#6B5733" />
          </g>
        </svg>
      </div>
      <span className="text-white text-sm font-medium">Processing...</span>
      <style>{`
        @keyframes grind {
          0%   { transform: rotate(0deg); }
          25%  { transform: rotate(15deg); }
          50%  { transform: rotate(-15deg); }
          75%  { transform: rotate(10deg); }
          100% { transform: rotate(0deg); }
        }
      `}</style>
    </div>
  );
}