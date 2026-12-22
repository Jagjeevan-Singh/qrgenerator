/**
 * Premium Templates Selector Component
 * Displays advanced QR templates: Cyberpunk, Terminal, Hologram, Circuit, Matrix
 */

import React from 'react';
import { getTemplateOptions } from '../utils/premiumTemplates';

function PremiumTemplateSelector({ onApplyTemplate, isDarkMode }) {
  const templates = getTemplateOptions();

  return (
    <div className="w-full">
      <h3 className={`text-xs sm:text-sm font-semibold mb-4 text-center ${
        isDarkMode ? 'text-slate-200' : 'text-slate-700'
      }`}>
        Advanced Tech Templates
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-96 overflow-y-auto px-1">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onApplyTemplate(template.id)}
            className={`p-3 rounded-lg border-2 transition-all text-center hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isDarkMode
                ? 'border-slate-600 bg-slate-700 hover:bg-slate-600'
                : 'border-slate-300 bg-white hover:bg-slate-50'
            }`}
            title={template.description}
            type="button"
            aria-label={`Apply ${template.name} template`}
          >
            {/* Color Preview */}
            <div
              className={`w-full h-12 rounded mb-2 bg-gradient-to-br ${template.color} shadow-sm`}
            />
            <div className="text-lg mb-1">{template.icon}</div>
            <div
              className={`text-xs sm:text-sm font-semibold ${
                isDarkMode ? 'text-slate-200' : 'text-slate-900'
              }`}
            >
              {template.name}
            </div>
            <div
              className={`text-xs mt-1 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {template.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default PremiumTemplateSelector;
