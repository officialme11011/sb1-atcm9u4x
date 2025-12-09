import React, { useState, useEffect } from 'react';

interface DarkModeToggleProps {
  className?: string;
}

export default function DarkModeToggle({ className = '' }: DarkModeToggleProps) {
  const [isDark, setIsDark] = useState(false);

  // Check for saved theme preference or default to light mode
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <button
      onClick={toggleDarkMode}
      className={`
        relative w-8 h-8 rounded-full transition-all duration-300 ease-in-out
        hover:scale-110 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        ${isDark 
          ? 'bg-yellow-400 hover:bg-yellow-300 shadow-yellow-400/50 hover:shadow-yellow-400/70' 
          : 'bg-slate-700 hover:bg-slate-600 shadow-slate-700/50 hover:shadow-slate-700/70'
        }
        ${className}
      `}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      role="switch"
    >
      {/* Moon/Sun Icon Container */}
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-full">
        {/* Crescent Moon (Light Mode) */}
        <div
          className={`
            absolute inset-0 transition-all duration-500 ease-in-out transform
            ${isDark ? 'opacity-0 scale-0 rotate-180' : 'opacity-100 scale-100 rotate-0'}
          `}
        >
          <div className="relative w-full h-full">
            {/* Moon base */}
            <div className="absolute inset-1 bg-slate-200 rounded-full"></div>
            {/* Moon shadow to create crescent */}
            <div className="absolute top-0.5 right-0.5 w-5 h-5 bg-slate-700 rounded-full transform translate-x-0.5"></div>
            {/* Moon glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full opacity-80"></div>
          </div>
        </div>

        {/* Full Sun (Dark Mode) */}
        <div
          className={`
            absolute inset-0 transition-all duration-500 ease-in-out transform
            ${isDark ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 rotate-180'}
          `}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Sun rays */}
            <div className="absolute inset-0">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className={`
                    absolute w-0.5 h-1.5 bg-yellow-200 rounded-full
                    transform origin-bottom transition-all duration-300
                    ${isDark ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}
                  `}
                  style={{
                    transform: `rotate(${i * 45}deg)`,
                    top: '1px',
                    left: '50%',
                    marginLeft: '-1px',
                    transformOrigin: '50% 14px'
                  }}
                />
              ))}
            </div>
            {/* Sun center */}
            <div className="w-4 h-4 bg-yellow-200 rounded-full shadow-inner"></div>
          </div>
        </div>
      </div>

      {/* Hover glow effect */}
      <div
        className={`
          absolute inset-0 rounded-full transition-all duration-300 ease-in-out
          ${isDark 
            ? 'shadow-[0_0_20px_rgba(251,191,36,0.4)] hover:shadow-[0_0_30px_rgba(251,191,36,0.6)]' 
            : 'shadow-[0_0_20px_rgba(51,65,85,0.4)] hover:shadow-[0_0_30px_rgba(51,65,85,0.6)]'
          }
          opacity-0 hover:opacity-100
        `}
      />
    </button>
  );
}