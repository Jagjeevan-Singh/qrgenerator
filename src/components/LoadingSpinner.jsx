import React from 'react';

/**
 * Loading Spinner Component
 * Displays an animated loading indicator
 */
function LoadingSpinner({ isDarkMode, size = 'md' }) {
  const sizeClass = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  }[size];

  return (
    <div className="flex items-center justify-center">
      <div
        className={`${sizeClass} rounded-full animate-spin ${
          isDarkMode
            ? 'border-slate-700 border-t-blue-500'
            : 'border-slate-300 border-t-blue-600'
        }`}
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}

export default LoadingSpinner;
