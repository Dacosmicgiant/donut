// frontend/src/components/DonutIcon.jsx
import React from 'react';

function DonutIcon({ size = 48 }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Main donut body - tan/dough color */}
      <circle cx="50" cy="50" r="38" fill="#f5deb3" />
      <circle cx="50" cy="50" r="15" fill="#f5e6d3" />
      
      {/* Chocolate frosting on top */}
      <path
        d="M 50 12 A 38 38 0 0 1 88 50 A 38 38 0 0 1 50 88 A 38 38 0 0 1 12 50 A 38 38 0 0 1 50 12 Z"
        fill="#8d6e63"
        transform="translate(0, -8)"
      />
      
      {/* Frosting drips */}
      <ellipse cx="30" cy="52" rx="6" ry="10" fill="#8d6e63" />
      <ellipse cx="50" cy="55" rx="7" ry="12" fill="#8d6e63" />
      <ellipse cx="70" cy="52" rx="6" ry="10" fill="#8d6e63" />
      
      {/* Center hole shadow */}
      <circle cx="50" cy="50" r="15" fill="#d7ccc8" />
      <circle cx="50" cy="48" r="14" fill="#f5e6d3" />
      
      {/* Colorful sprinkles */}
      <rect x="35" y="25" width="3" height="8" fill="#ff6b6b" rx="1.5" transform="rotate(45 36.5 29)" />
      <rect x="55" y="22" width="3" height="8" fill="#4ecdc4" rx="1.5" transform="rotate(-30 56.5 26)" />
      <rect x="65" y="30" width="3" height="8" fill="#ffe66d" rx="1.5" transform="rotate(20 66.5 34)" />
      <rect x="42" y="20" width="3" height="8" fill="#ff6b6b" rx="1.5" transform="rotate(-45 43.5 24)" />
      <rect x="60" y="35" width="3" height="8" fill="#95e1d3" rx="1.5" transform="rotate(60 61.5 39)" />
      <rect x="25" y="32" width="3" height="8" fill="#ffa07a" rx="1.5" transform="rotate(-15 26.5 36)" />
      <rect x="72" y="40" width="3" height="8" fill="#dda15e" rx="1.5" transform="rotate(75 73.5 44)" />
      <rect x="48" y="28" width="3" height="8" fill="#ff6b6b" rx="1.5" transform="rotate(15 49.5 32)" />
      <rect x="38" y="35" width="3" height="8" fill="#4ecdc4" rx="1.5" transform="rotate(-60 39.5 39)" />
      
      {/* Shine/highlight on frosting */}
      <ellipse cx="40" cy="25" rx="8" ry="5" fill="#a1887f" opacity="0.6" />
    </svg>
  );
}

export default DonutIcon;