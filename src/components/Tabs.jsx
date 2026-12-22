import React, { useState } from 'react';

/**
 * Tabs Component
 * Accessible tab interface with keyboard navigation
 */
function Tabs({ tabs, isDarkMode }) {
  const [activeTab, setActiveTab] = useState(0);

  /**
   * Handle keyboard navigation
   */
  const handleKeyDown = (e, index) => {
    let newIndex = index;

    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        newIndex = index === 0 ? tabs.length - 1 : index - 1;
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        newIndex = index === tabs.length - 1 ? 0 : index + 1;
        break;
      case 'Home':
        e.preventDefault();
        newIndex = 0;
        break;
      case 'End':
        e.preventDefault();
        newIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    setActiveTab(newIndex);
  };

  return (
    <div className="w-full">
      {/* Tab Headers */}
      <div
        className={`flex gap-1 mb-4 border-b overflow-x-auto ${
          isDarkMode ? 'border-slate-700' : 'border-slate-200'
        }`}
        role="tablist"
        aria-label="QR Code customization options"
      >
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium border-b-2 transition-all whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
              activeTab === idx
                ? isDarkMode
                  ? 'border-blue-500 text-blue-400'
                  : 'border-blue-600 text-blue-600'
                : isDarkMode
                ? 'border-transparent text-slate-400 hover:text-slate-300'
                : 'border-transparent text-slate-600 hover:text-slate-700'
            }`}
            role="tab"
            aria-selected={activeTab === idx}
            aria-controls={`tabpanel-${idx}`}
            id={`tab-${idx}`}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div
        role="tabpanel"
        id={`tabpanel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
      >
        {tabs[activeTab].content}
      </div>
    </div>
  );
}

export default Tabs;
