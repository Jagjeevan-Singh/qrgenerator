import React from 'react';

function UrlInput({ value, onChange, error, isDarkMode }) {
  return (
    <div>
      <label htmlFor="url-input" className={`block text-sm sm:text-base font-medium mb-2 ${
        isDarkMode ? 'text-slate-200' : 'text-slate-700'
      }`}>
        Enter URL
      </label>
      <div className="relative w-full">
        <input
          id="url-input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://example.com"
          className={`w-full max-w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm sm:text-base ${
            error
              ? isDarkMode
                ? 'border-red-400 focus:ring-red-500 bg-red-950 text-white'
                : 'border-red-300 focus:ring-red-500 bg-red-50 text-slate-900'
              : isDarkMode
              ? 'border-slate-600 focus:ring-blue-500 bg-slate-700 text-white'
              : 'border-slate-300 focus:ring-blue-500 bg-white text-slate-900'
          }`}
          aria-describedby={error ? 'url-error' : undefined}
        />
        {value && !error && (
          <div className={`absolute right-3 top-3 flex items-center ${
            isDarkMode ? 'text-green-400' : 'text-green-500'
          }`}>
            <svg
              className="w-6 h-6 max-w-full"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>
      {error && (
        <p id="url-error" className={`mt-2 text-xs sm:text-sm flex items-center gap-1 ${
          isDarkMode ? 'text-red-400' : 'text-red-600'
        }`}>
          <svg className="w-4 h-4 max-w-full flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export default UrlInput;
