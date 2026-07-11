import React from 'react';

interface SmileLogoProps {
  className?: string;
  iconClassName?: string;
  showText?: boolean;
}

export default function SmileLogo({
  className = 'flex items-center gap-3 select-none',
  iconClassName = 'h-10 w-10 text-slate-800 dark:text-slate-900',
  showText = true,
}: SmileLogoProps) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconClassName}
      >
        {/* Tooth Outer Contour */}
        <path
          d="M100 45
             C75 25, 43 35, 47 75
             C49 105, 60 122, 67 150
             C69 160, 73 172, 78 172
             C83 172, 85 160, 88 143
             C90 130, 110 130, 112 143
             C115 160, 117 172, 122 172
             C127 172, 131 160, 133 150
             C140 122, 151 105, 153 75
             C157 35, 125 25, 100 45 Z"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      {showText && (
        <div className="flex flex-col">
          <span className="font-sans text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 leading-none">
            DENTAL
          </span>
          <span className="font-sans text-[9px] md:text-[10px] font-bold tracking-[0.25em] text-teal-600 leading-none mt-1">
            PROCEDURES
          </span>
        </div>
      )}
    </div>
  );
}
