import React from 'react';

/**
 * Color Controls Component
 * Manages QR code foreground and background colors
 */
function ColorControls({
  foregroundColor,
  backgroundColor,
  useGradient,
  isTransparent,
  onForegroundChange,
  onBackgroundChange,
  onGradientToggle,
  onTransparentToggle,
  isDarkMode,
}) {
  return (
    <div className="space-y-5 w-full">
      {/* Foreground Color */}
      <div className="w-full">
        <label className={`block text-sm sm:text-base font-medium mb-2.5 ${
          isDarkMode ? 'text-slate-200' : 'text-slate-700'
        }`}>
          Dot Color
        </label>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <input
            type="color"
            value={foregroundColor}
            onChange={(e) => onForegroundChange(e.target.value)}
            className="w-12 h-12 rounded cursor-pointer border-2 border-slate-300 dark:border-slate-600 flex-shrink-0"
            aria-label="Foreground color picker"
          />
          <input
            type="text"
            value={foregroundColor}
            onChange={(e) => onForegroundChange(e.target.value)}
            className={`w-full sm:flex-1 px-3 py-2 rounded border text-sm ${
              isDarkMode
                ? 'bg-slate-700 border-slate-600 text-white'
                : 'bg-white border-slate-300 text-slate-900'
            }`}
            placeholder="#000000"
            aria-label="Foreground color hex value"
          />
        </div>
      </div>

      {/* Background Color */}
      <div className="w-full">
        <label className={`block text-sm sm:text-base font-medium mb-2.5 ${
          isDarkMode ? 'text-slate-200' : 'text-slate-700'
        }`}>
          Background Color
        </label>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <input
            type="color"
            value={backgroundColor}
            onChange={(e) => onBackgroundChange(e.target.value)}
            disabled={isTransparent}
            className={`w-12 h-12 rounded cursor-pointer border-2 flex-shrink-0 ${
              isTransparent
                ? 'opacity-50 cursor-not-allowed border-slate-300'
                : 'border-slate-300 dark:border-slate-600'
            }`}
            aria-label="Background color picker"
          />
          <input
            type="text"
            value={backgroundColor}
            onChange={(e) => onBackgroundChange(e.target.value)}
            disabled={isTransparent}
            className={`w-full sm:flex-1 px-3 py-2 rounded border text-sm ${
              isTransparent
                ? 'opacity-50'
                : isDarkMode
                ? 'bg-slate-700 border-slate-600 text-white'
                : 'bg-white border-slate-300 text-slate-900'
            }`}
            placeholder="#ffffff"
            aria-label="Background color hex value"
          />
        </div>
      </div>

      {/* Divider */}
      <div className={`h-px ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`} />

      {/* Transparent Background Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full">
        <label className={`text-sm sm:text-base font-medium ${
          isDarkMode ? 'text-slate-200' : 'text-slate-700'
        }`}>
          Transparent Background
        </label>
        <button
          onClick={onTransparentToggle}
          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors flex-shrink-0 ${
            isTransparent
              ? 'bg-blue-600'
              : isDarkMode
              ? 'bg-slate-700'
              : 'bg-slate-300'
          }`}
          role="switch"
          aria-checked={isTransparent}
          aria-label="Toggle transparent background"
          type="button"
        >
          <span
            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
              isTransparent ? 'translate-x-7' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Gradient Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full">
        <label className={`text-sm sm:text-base font-medium ${
          isDarkMode ? 'text-slate-200' : 'text-slate-700'
        }`}>
          Gradient Effect (Premium)
        </label>
        <button
          onClick={onGradientToggle}
          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors flex-shrink-0 ${
            useGradient
              ? 'bg-blue-600'
              : isDarkMode
              ? 'bg-slate-700'
              : 'bg-slate-300'
          }`}
          role="switch"
          aria-checked={useGradient}
          aria-label="Toggle gradient effect"
          type="button"
        >
          <span
            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
              useGradient ? 'translate-x-7' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  );
}

export default ColorControls;
