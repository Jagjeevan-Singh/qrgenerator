import React from 'react';

/**
 * Template Selector Component
 * Displays preset QR code styling templates
 */
function TemplateSelector({ onApplyTemplate, isDarkMode }) {
  const templates = [
    {
      name: 'Classic Black',
      description: 'Timeless black on white',
      icon: '⬛',
      color: 'from-black to-slate-700',
      config: {
        foreground: '#000000',
        background: '#ffffff',
        dotStyle: 'square',
        cornerStyle: 'square',
        transparent: false,
        gradient: false,
      },
    },
    {
      name: 'Premium Gold',
      description: 'Luxury gold aesthetic',
      icon: '✨',
      color: 'from-yellow-600 to-yellow-900',
      config: {
        foreground: '#d4af37',
        background: '#1a1a1a',
        dotStyle: 'rounded',
        cornerStyle: 'rounded',
        transparent: false,
        gradient: true,
      },
    },
    {
      name: 'Neon Blue',
      description: 'Electric blue vibes',
      icon: '⚡',
      color: 'from-cyan-400 to-blue-600',
      config: {
        foreground: '#00d4ff',
        background: '#0a0a0a',
        dotStyle: 'extra-rounded',
        cornerStyle: 'circle',
        transparent: false,
        gradient: true,
      },
    },
    {
      name: 'Dark Mode',
      description: 'Eye-friendly dark theme',
      icon: '🌙',
      color: 'from-slate-700 to-slate-900',
      config: {
        foreground: '#e5e7eb',
        background: '#1f2937',
        dotStyle: 'dots',
        cornerStyle: 'rounded',
        transparent: false,
        gradient: false,
      },
    },
    {
      name: 'Minimal White',
      description: 'Clean & minimal design',
      icon: '◻',
      color: 'from-gray-300 to-gray-100',
      config: {
        foreground: '#111827',
        background: '#f3f4f6',
        dotStyle: 'square',
        cornerStyle: 'square',
        transparent: false,
        gradient: false,
      },
    },
    {
      name: 'Gradient Pro',
      description: 'Modern gradient style',
      icon: '🎨',
      color: 'from-indigo-500 to-purple-600',
      config: {
        foreground: '#6366f1',
        background: '#ffffff',
        dotStyle: 'rounded',
        cornerStyle: 'circle',
        transparent: false,
        gradient: true,
      },
    },
    {
      name: 'Coffee Theme',
      description: 'Warm & cozy browns',
      icon: '☕',
      color: 'from-amber-700 to-orange-800',
      config: {
        foreground: '#5a3a2a',
        background: '#f5e6d3',
        dotStyle: 'rounded',
        cornerStyle: 'rounded',
        transparent: false,
        gradient: false,
      },
    },
  ];

  return (
    <div className="w-full">
      <h3 className={`text-xs sm:text-sm font-semibold mb-4 text-center ${
        isDarkMode ? 'text-slate-200' : 'text-slate-700'
      }`}>
        Choose a Style Preset
      </h3>
      <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto px-1">
        {templates.map((template) => (
          <button
            key={template.name}
            onClick={() => onApplyTemplate(template.config)}
            className={`p-3 rounded-lg border-2 transition-all text-center hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isDarkMode
                ? 'border-slate-600 bg-slate-700 hover:bg-slate-600'
                : 'border-slate-300 bg-white hover:bg-slate-50'
            }`}
            title={template.description}
            type="button"
            aria-label={`Apply ${template.name} template`}
          >
            {/* Color Preview Thumbnail */}
            <div
              className={`w-full h-12 rounded mb-2 bg-gradient-to-br ${template.color} shadow-sm`}
            />
            <div className="text-2xl mb-1">{template.icon}</div>
            <div className={`text-xs sm:text-sm font-semibold ${
              isDarkMode ? 'text-slate-200' : 'text-slate-900'
            }`}>
              {template.name}
            </div>
            <div className={`text-xs mt-1 ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}>
              {template.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default TemplateSelector;
