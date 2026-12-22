import React from 'react';

/**
 * Shape Controls Component
 * Manages QR code dot style and corner eye styles
 */
function ShapeControls({
  dotStyle,
  cornerEyeStyle,
  onDotStyleChange,
  onCornerEyeStyleChange,
  isDarkMode,
}) {
  const dotStyles = [
    { value: 'square', label: 'Square', icon: '■' },
    { value: 'rounded', label: 'Rounded', icon: '●' },
    { value: 'dots', label: 'Dots', icon: '◆' },
    { value: 'extra-rounded', label: 'Extra Rounded', icon: '◯' },
  ];

  const cornerStyles = [
    { value: 'square', label: 'Square', icon: '⬚' },
    { value: 'circle', label: 'Circle', icon: '⭕' },
    { value: 'rounded', label: 'Rounded', icon: '⬜' },
  ];

  return (
    <div className="space-y-6 w-full">
      {/* Dot Styles */}
      <div className="w-full">
        <label className={`block text-sm sm:text-base font-semibold mb-3 ${
          isDarkMode ? 'text-slate-200' : 'text-slate-700'
        }`}>
          Dot Style
        </label>
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Dot style options">
          {dotStyles.map((style) => (
            <button
              key={style.value}
              onClick={() => onDotStyleChange(style.value)}
              className={`p-3 rounded-lg border-2 transition-all text-center focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                dotStyle === style.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
                  : isDarkMode
                  ? 'border-slate-600 bg-slate-700 hover:bg-slate-600'
                  : 'border-slate-300 bg-slate-50 hover:bg-white'
              }`}
              type="button"
              aria-pressed={dotStyle === style.value}
              aria-label={style.label}
            >
              <div className="text-2xl mb-1">{style.icon}</div>
              <div className={`text-xs font-medium ${
                isDarkMode ? 'text-slate-200' : 'text-slate-700'
              }`}>
                {style.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Corner Eye Styles */}
      <div className="w-full">
        <label className={`block text-sm sm:text-base font-semibold mb-3 ${
          isDarkMode ? 'text-slate-200' : 'text-slate-700'
        }`}>
          Corner Eyes
        </label>
        <div className="grid grid-cols-3 gap-2" role="group" aria-label="Corner eye style options">
          {cornerStyles.map((style) => (
            <button
              key={style.value}
              onClick={() => onCornerEyeStyleChange(style.value)}
              className={`p-3 rounded-lg border-2 transition-all text-center focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                cornerEyeStyle === style.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
                  : isDarkMode
                  ? 'border-slate-600 bg-slate-700 hover:bg-slate-600'
                  : 'border-slate-300 bg-slate-50 hover:bg-white'
              }`}
              type="button"
              aria-pressed={cornerEyeStyle === style.value}
              aria-label={style.label}
            >
              <div className="text-2xl mb-1">{style.icon}</div>
              <div className={`text-xs font-medium ${
                isDarkMode ? 'text-slate-200' : 'text-slate-700'
              }`}>
                {style.label}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ShapeControls;
