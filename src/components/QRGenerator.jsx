import React, { useState } from 'react';
import UrlInput from './UrlInput';
import QRPreview from './QRPreview';
import ColorControls from './ColorControls';
import ShapeControls from './ShapeControls';
import SizeControl from './SizeControl';
import TemplateSelector from './TemplateSelector';
import MaskShapeSelector from './MaskShapeSelector';
import PremiumTemplateSelector from './PremiumTemplateSelector';
import Tabs from './Tabs';
import Toast from './Toast';
import { copyToClipboard } from '../utils/downloadUtils';
import { applyTemplateConfig, getTemplate } from '../utils/premiumTemplates';

/**
 * QR Generator - Main Component
 * Orchestrates all QR code generation and customization with masked QR support
 * Supports standard and advanced masked QR codes with premium templates
 */
function QRGenerator({ isDarkMode, onToggleDarkMode }) {
  const [url, setUrl] = useState('');
  const [validationError, setValidationError] = useState('');
  const [size, setSize] = useState(400);
  const [foregroundColor, setForegroundColor] = useState('#000000');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [dotStyle, setDotStyle] = useState('square');
  const [cornerEyeStyle, setCornerEyeStyle] = useState('square');
  const [isTransparent, setIsTransparent] = useState(false);
  const [useGradient, setUseGradient] = useState(false);
  
  // Masked QR states
  const [selectedMask, setSelectedMask] = useState(null);
  const [safetyMargin, setSafetyMargin] = useState(14);
  const [animationStyle, setAnimationStyle] = useState('none');
  
  const [toast, setToast] = useState(null);

  // Default values for reset functionality
  const defaultState = {
    url: '',
    size: 400,
    foregroundColor: '#000000',
    backgroundColor: '#ffffff',
    dotStyle: 'square',
    cornerEyeStyle: 'square',
    isTransparent: false,
    useGradient: false,
    selectedMask: null,
    safetyMargin: 14,
    animationStyle: 'none',
  };

  /**
   * Validate URL format
   */
  const validateUrl = (urlString) => {
    if (!urlString.trim()) {
      return { valid: false, error: 'URL cannot be empty' };
    }

    try {
      new URL(urlString);
      return { valid: true, error: '' };
    } catch {
      return { valid: false, error: 'Please enter a valid URL' };
    }
  };

  /**
   * Handle URL input changes
   */
  const handleUrlChange = (newUrl) => {
    setUrl(newUrl);
    const validation = validateUrl(newUrl);
    setValidationError(validation.error);
  };

  /**
   * Handle template application - standard templates
   */
  const handleApplyTemplate = (config) => {
    setForegroundColor(config.foreground);
    setBackgroundColor(config.background);
    setDotStyle(config.dotStyle);
    setCornerEyeStyle(config.cornerStyle);
    setIsTransparent(config.transparent);
    setUseGradient(config.gradient);
    setToast({ message: 'Template applied!', type: 'success' });
  };

  /**
   * Handle premium template application
   * Applies colors, styles, and optional mask
   */
  const handleApplyPremiumTemplate = (templateId) => {
    const template = getTemplate(templateId);
    if (!template) return;

    const config = applyTemplateConfig(template);
    setForegroundColor(config.foregroundColor);
    setBackgroundColor(config.backgroundColor);
    setDotStyle(config.dotStyle);
    setCornerEyeStyle(config.cornerEyeStyle);
    setIsTransparent(config.isTransparent);
    setUseGradient(config.useGradient);
    setSelectedMask(config.selectedMask);
    setAnimationStyle(config.animationStyle);
    setToast({
      message: `${template.name} template applied with mask!`,
      type: 'success',
    });
  };

  /**
   * Reset all settings to defaults
   */
  const handleResetSettings = () => {
    setUrl(defaultState.url);
    setValidationError('');
    setSize(defaultState.size);
    setForegroundColor(defaultState.foregroundColor);
    setBackgroundColor(defaultState.backgroundColor);
    setDotStyle(defaultState.dotStyle);
    setCornerEyeStyle(defaultState.cornerEyeStyle);
    setIsTransparent(defaultState.isTransparent);
    setUseGradient(defaultState.useGradient);
    setSelectedMask(defaultState.selectedMask);
    setSafetyMargin(defaultState.safetyMargin);
    setAnimationStyle(defaultState.animationStyle);
    setToast({ message: 'Settings reset to defaults', type: 'success' });
  };

  /**
   * Copy current URL to clipboard
   */
  const handleCopyUrl = async () => {
    if (!url.trim()) {
      setToast({ message: 'No URL to copy', type: 'error' });
      return;
    }
    const result = await copyToClipboard(url);
    if (result.success) {
      setToast({ message: 'URL copied to clipboard!', type: 'success' });
    } else {
      setToast({ message: 'Failed to copy URL', type: 'error' });
    }
  };

  const isUrlValid = url.trim() && !validationError;

  /**
   * Tab configuration for control panel
   */
  const controlTabs = [
    {
      label: '🎨 Colors',
      content: (
        <ColorControls
          foregroundColor={foregroundColor}
          backgroundColor={backgroundColor}
          useGradient={useGradient}
          isTransparent={isTransparent}
          onForegroundChange={setForegroundColor}
          onBackgroundChange={setBackgroundColor}
          onGradientToggle={() => setUseGradient(!useGradient)}
          onTransparentToggle={() => setIsTransparent(!isTransparent)}
          isDarkMode={isDarkMode}
        />
      ),
    },
    {
      label: '◼ Shapes',
      content: (
        <ShapeControls
          dotStyle={dotStyle}
          cornerEyeStyle={cornerEyeStyle}
          onDotStyleChange={setDotStyle}
          onCornerEyeStyleChange={setCornerEyeStyle}
          isDarkMode={isDarkMode}
        />
      ),
    },
    {
      label: '📏 Size',
      content: (
        <SizeControl
          size={size}
          onSizeChange={setSize}
          isDarkMode={isDarkMode}
        />
      ),
    },
    {
      label: '🎭 Masks',
      content: (
        <MaskShapeSelector
          selectedMask={selectedMask}
          onMaskChange={setSelectedMask}
          isDarkMode={isDarkMode}
          safetyMargin={safetyMargin}
          onSafetyMarginChange={setSafetyMargin}
        />
      ),
    },
    {
      label: '⭐ Templates',
      content: (
        <TemplateSelector
          onApplyTemplate={handleApplyTemplate}
          isDarkMode={isDarkMode}
        />
      ),
    },
    {
      label: '⚡ Tech Templates',
      content: (
        <PremiumTemplateSelector
          onApplyTemplate={handleApplyPremiumTemplate}
          isDarkMode={isDarkMode}
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center w-full">
      {/* Header Section - Centered */}
      <div className="max-w-2xl w-full mx-auto mb-8">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="text-center w-full">
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-2 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Smart QR Generator
            </h1>
            <p className={`text-base sm:text-lg md:text-xl ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Create stunning QR codes with advanced customization
            </p>
          </div>
          <button
            onClick={onToggleDarkMode}
            className={`w-full sm:w-auto p-3 rounded-lg transition-all hover:scale-110 ${
              isDarkMode
                ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            type="button"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      {/* Main Content - Responsive Layout */}
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Panel - Controls */}
          <div className="md:col-span-1">
            <div className={`rounded-xl shadow-xl overflow-hidden h-fit md:sticky md:top-6 ${
              isDarkMode
                ? 'bg-slate-800 border border-slate-700'
                : 'bg-white border border-slate-200'
            }`}>
              {/* URL Input Section */}
              <div className={`p-6 border-b ${
                isDarkMode ? 'border-slate-700' : 'border-slate-200'
              }`}>
                <UrlInput
                  value={url}
                  onChange={handleUrlChange}
                  error={validationError}
                  isDarkMode={isDarkMode}
                />

                {/* URL Action Buttons */}
                {url && (
                  <div className="flex flex-col sm:flex-row gap-2 mt-4">
                    <button
                      onClick={handleCopyUrl}
                      className={`w-full sm:w-auto px-3 py-2 rounded text-sm font-medium transition-all ${
                        isDarkMode
                          ? 'bg-slate-700 hover:bg-slate-600 text-slate-200'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                      type="button"
                      aria-label="Copy URL to clipboard"
                    >
                      📋 Copy
                    </button>
                  </div>
                )}
              </div>

              {/* Tabs Section */}
              <div className="p-6">
                <Tabs tabs={controlTabs} isDarkMode={isDarkMode} />
              </div>

              {/* Action Buttons */}
              <div className={`p-6 border-t ${
                isDarkMode ? 'border-slate-700' : 'border-slate-200'
              }`}>
                <button
                  onClick={handleResetSettings}
                  className={`w-full px-4 py-2.5 rounded-lg font-medium transition-all ${
                    isDarkMode
                      ? 'bg-red-900 hover:bg-red-800 text-red-100'
                      : 'bg-red-100 hover:bg-red-200 text-red-700'
                  }`}
                  type="button"
                  aria-label="Reset all settings to defaults"
                >
                  🔄 Reset All
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="md:col-span-1">
            <div className={`rounded-xl shadow-xl p-8 min-h-fit flex justify-center items-center ${
              isDarkMode
                ? 'bg-slate-800 border border-slate-700'
                : 'bg-white border border-slate-200'
            }`}>
              <QRPreview
                url={url}
                isValid={isUrlValid}
                size={size}
                foregroundColor={foregroundColor}
                backgroundColor={backgroundColor}
                dotStyle={dotStyle}
                cornerEyeStyle={cornerEyeStyle}
                isTransparent={isTransparent}
                selectedMask={selectedMask}
                safetyMargin={safetyMargin}
                animationStyle={animationStyle}
                isDarkMode={isDarkMode}
                onDownloadSuccess={(message) => {
                  setToast({ message, type: 'success' });
                }}
                onDownloadError={(message) => {
                  setToast({ message, type: 'error' });
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      {!url && (
        <div className="max-w-7xl mx-auto mt-8">
          <div className={`rounded-lg p-4 text-center ${
            isDarkMode
              ? 'bg-slate-800 border border-slate-700'
              : 'bg-slate-50 border border-slate-200'
          }`}>
            <p className={`text-sm ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              💡 Enter a URL and customize your QR code using the control panel on the left
            </p>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          duration={3000}
        />
      )}
    </div>
  );
}

export default QRGenerator;
