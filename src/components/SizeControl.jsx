import React from 'react';

/**
 * Size Control Component
 * Manages QR code dimensions with slider and presets
 */
function SizeControl({ size, onSizeChange, isDarkMode }) {
  return (
    <div className="w-full">
      <label htmlFor="size-slider" className={`block text-sm sm:text-base font-medium mb-4 ${
        isDarkMode ? 'text-slate-200' : 'text-slate-700'
      }`}>
        QR Code Size
      </label>

      <div className="space-y-3">
        {/* Slider */}
        <input
          id="size-slider"
          type="range"
          min="256"
          max="2048"
          step="32"
          value={size}
          onChange={(e) => onSizeChange(Number(e.target.value))}
          className="w-full h-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="QR code size slider"
          aria-valuemin="256"
          aria-valuemax="2048"
          aria-valuenow={size}
          aria-valuetext={`${size} pixels`}
        />

        {/* Size Display */}
        <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 rounded-lg gap-2 ${
          isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
        }`}>
          <span className={`text-sm sm:text-base font-medium ${
            isDarkMode ? 'text-slate-200' : 'text-slate-700'
          }`}>
            Current Size:
          </span>
          <span className={`text-lg sm:text-xl font-bold ${
            isDarkMode ? 'text-blue-400' : 'text-blue-600'
          }`}>
            {size}×{size}px
          </span>
        </div>

        {/* Preset Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[256, 512, 1024, 2048].map((preset) => (
            <button
              key={preset}
              onClick={() => onSizeChange(preset)}
              className={`p-2 rounded text-xs sm:text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                size === preset
                  ? 'bg-blue-600 text-white'
                  : isDarkMode
                  ? 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
              type="button"
              aria-pressed={size === preset}
              aria-label={`Set size to ${preset} pixels`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SizeControl;
