/**
 * Mask Shape Selector Component
 * Displays grid of shape thumbnails for QR masking
 * Allows selection between animal and tech-based masks
 */

import React, { useState } from 'react';
import { getMaskOptions, getMasksByCategory } from '../utils/maskShapes';
import { recommendSafetyMargin } from '../utils/scanSafetyValidator';

function MaskShapeSelector({
  selectedMask,
  onMaskChange,
  isDarkMode,
  safetyMargin,
  onSafetyMarginChange,
}) {
  const [category, setCategory] = useState('tech'); // 'tech' or 'animal'
  const allMasks = getMaskOptions();
  const masksByCategory = getMasksByCategory(category);
  const marginRec = selectedMask
    ? recommendSafetyMargin(selectedMask, 21)
    : { recommended: 14 };

  return (
    <div className="w-full space-y-4">
      {/* Category Tabs */}
      <div className="flex gap-2 border-b">
        <button
          onClick={() => setCategory('tech')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-all ${
            category === 'tech'
              ? isDarkMode
                ? 'border-blue-500 text-blue-400'
                : 'border-blue-600 text-blue-600'
              : isDarkMode
              ? 'border-transparent text-slate-400'
              : 'border-transparent text-slate-600'
          }`}
          type="button"
        >
          🔧 Tech Shapes
        </button>
        <button
          onClick={() => setCategory('animal')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-all ${
            category === 'animal'
              ? isDarkMode
                ? 'border-blue-500 text-blue-400'
                : 'border-blue-600 text-blue-600'
              : isDarkMode
              ? 'border-transparent text-slate-400'
              : 'border-transparent text-slate-600'
          }`}
          type="button"
        >
          🦁 Animal Shapes
        </button>
      </div>

      {/* Shape Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-96 overflow-y-auto px-1">
        {/* None/Clear option */}
        <button
          onClick={() => onMaskChange(null)}
          className={`p-3 rounded-lg border-2 transition-all text-center hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            !selectedMask
              ? isDarkMode
                ? 'border-blue-500 bg-blue-900'
                : 'border-blue-600 bg-blue-100'
              : isDarkMode
              ? 'border-slate-600 bg-slate-700 hover:bg-slate-600'
              : 'border-slate-300 bg-white hover:bg-slate-50'
          }`}
          title="No mask - standard square QR"
          type="button"
          aria-label="Remove mask"
        >
          <div className="text-2xl mb-1">⬜</div>
          <div
            className={`text-xs sm:text-sm font-semibold ${
              isDarkMode ? 'text-slate-200' : 'text-slate-900'
            }`}
          >
            Standard
          </div>
          <div
            className={`text-xs mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
          >
            No mask
          </div>
        </button>

        {/* Mask options */}
        {Object.entries(masksByCategory).map(([key, mask]) => (
          <button
            key={key}
            onClick={() => onMaskChange(key)}
            className={`p-3 rounded-lg border-2 transition-all text-center hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              selectedMask === key
                ? isDarkMode
                  ? 'border-blue-500 bg-blue-900'
                  : 'border-blue-600 bg-blue-100'
                : isDarkMode
                ? 'border-slate-600 bg-slate-700 hover:bg-slate-600'
                : 'border-slate-300 bg-white hover:bg-slate-50'
            }`}
            title={mask.instruction}
            type="button"
            aria-label={`Select ${mask.name} mask`}
          >
            {/* Shape preview - simplified SVG */}
            <div
              className={`w-full h-12 rounded mb-2 ${
                category === 'tech' ? 'bg-gradient-to-br from-cyan-400 to-blue-600' : 'from-amber-400 to-orange-600'
              }`}
            />
            <div
              className={`text-xs sm:text-sm font-semibold ${
                isDarkMode ? 'text-slate-200' : 'text-slate-900'
              }`}
            >
              {mask.name}
            </div>
          </button>
        ))}
      </div>

      {/* Safety Margin Slider */}
      <div className="pt-4 border-t">
        <label
          htmlFor="safety-margin"
          className={`block text-sm sm:text-base font-medium mb-3 ${
            isDarkMode ? 'text-slate-200' : 'text-slate-700'
          }`}
        >
          Safety Margin (Quiet Zone)
        </label>
        <div className="space-y-2">
          <input
            id="safety-margin"
            type="range"
            min="12"
            max="25"
            step="1"
            value={safetyMargin}
            onChange={(e) => onSafetyMarginChange(Number(e.target.value))}
            className="w-full h-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg appearance-none cursor-pointer accent-blue-600"
            aria-label="Safety margin percentage"
            aria-valuemin="12"
            aria-valuemax="25"
            aria-valuenow={safetyMargin}
          />
          <div
            className={`flex justify-between text-xs sm:text-sm ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            <span>Minimum Safety</span>
            <span className="font-semibold">{safetyMargin}%</span>
            <span>Maximum Mask</span>
          </div>
        </div>

        {/* Recommendation */}
        {selectedMask && (
          <div
            className={`mt-3 p-3 rounded-lg text-xs sm:text-sm ${
              safetyMargin >= marginRec.min && safetyMargin <= marginRec.max
                ? isDarkMode
                  ? 'bg-green-900 border border-green-700 text-green-200'
                  : 'bg-green-50 border border-green-300 text-green-700'
                : isDarkMode
                ? 'bg-yellow-900 border border-yellow-700 text-yellow-200'
                : 'bg-yellow-50 border border-yellow-300 text-yellow-700'
            }`}
          >
            <strong>Recommended: {marginRec.recommended}%</strong>
            <p className="mt-1">{marginRec.reason}</p>
          </div>
        )}
      </div>

      {/* Error Correction Level Selector */}
      <div className="pt-4 border-t">
        <label
          className={`block text-sm sm:text-base font-medium mb-3 ${
            isDarkMode ? 'text-slate-200' : 'text-slate-700'
          }`}
        >
          Error Correction Level
        </label>
        <div className="grid grid-cols-4 gap-2">
          {['L', 'M', 'Q', 'H'].map((level) => (
            <div
              key={level}
              className={`p-2 rounded text-center text-xs sm:text-sm font-medium cursor-help border ${
                isDarkMode
                  ? 'bg-slate-700 border-slate-600 text-slate-200'
                  : 'bg-slate-100 border-slate-300 text-slate-700'
              }`}
              title={
                {
                  L: '7% recovery',
                  M: '15% recovery',
                  Q: '25% recovery',
                  H: '30% recovery (Recommended for masks)',
                }[level]
              }
            >
              {level}
            </div>
          ))}
        </div>
        <p
          className={`mt-2 text-xs sm:text-sm ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          ✓ Uses Error Correction Level <strong>H (30%)</strong> for masked QR codes
        </p>
      </div>
    </div>
  );
}

export default MaskShapeSelector;
