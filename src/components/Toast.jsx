import React, { useState, useEffect } from 'react';

/**
 * Toast Notification Component
 * Displays temporary notifications for user feedback
 */
function Toast({ message, type = 'success', duration = 3000 }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!isVisible) return null;

  const bgColor =
    type === 'success'
      ? 'bg-green-500'
      : type === 'error'
      ? 'bg-red-500'
      : 'bg-blue-500';

  const icon =
    type === 'success'
      ? '✓'
      : type === 'error'
      ? '✕'
      : 'ℹ';

  return (
    <div
      className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 ${bgColor} text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg shadow-lg flex items-center gap-3 animate-pulse z-50 max-w-xs text-sm sm:text-base`}
      role="alert"
      aria-live="polite"
    >
      <span className="text-lg sm:text-xl font-bold flex-shrink-0">{icon}</span>
      <span className="font-medium">{message}</span>
    </div>
  );
}

export default Toast;
