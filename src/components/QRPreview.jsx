import React, { useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import Modal from './Modal';
import { downloadQRCodePNG, downloadQRCodeJPG, downloadQRCodeSVG } from '../utils/downloadUtils';
import { validateMaskSafety } from '../utils/scanSafetyValidator';
import { useMaskedQR, getMaskedSVGElement, serializeMaskedSVG } from '../hooks/useMaskedQR';

/**
 * QR Code Preview Component
 * Displays live QR code with optional SVG mask support
 * Handles masked and standard QR rendering with download capabilities
 */
function QRPreview({
  url,
  isValid,
  size,
  foregroundColor,
  backgroundColor,
  dotStyle,
  cornerEyeStyle,
  isTransparent,
  isDarkMode,
  selectedMask = null,
  safetyMargin = 14,
  animationStyle = 'none',
  onDownloadSuccess,
  onDownloadError,
}) {
  const qrContainerRef = useRef(null);
  const qrInstanceRef = useRef(null);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [maskWarnings, setMaskWarnings] = useState([]);
  const [isMasked, setIsMasked] = useState(!!selectedMask);

  /**
   * Initialize and update QR code
   * Uses persistent instance pattern to avoid recreating object
   * Always uses error correction level H for mask compatibility
   */
  useEffect(() => {
    if (!qrContainerRef.current) return;

    // Validate mask safety if mask is selected
    if (selectedMask) {
      const safety = validateMaskSafety({
        qrSize: size,
        maskId: selectedMask,
        moduleCount: 21,
        safetyMargin,
      });
      setMaskWarnings(safety.warnings);
    } else {
      setMaskWarnings([]);
    }

    const qrConfig = {
      width: size,
      height: size,
      data: url || ' ',
      image: '',
      margin: 10,
      type: selectedMask ? 'svg' : 'canvas', // Force SVG when mask is active
      qrOptions: {
        typeNumber: 0,
        mode: 'Byte',
        errorCorrectionLevel: 'H', // Error correction H for mask compatibility
      },
      imageOptions: {
        hideBackgroundDots: true,
        imageSize: 0.4,
        margin: 0,
      },
      dotsOptions: {
        color: foregroundColor,
        type: dotStyle || 'square',
      },
      backgroundOptions: {
        color: isTransparent ? 'rgba(0,0,0,0)' : backgroundColor,
      },
      cornersSquareOptions: {
        color: foregroundColor,
        type: cornerEyeStyle || 'square',
      },
      cornersDotOptions: {
        color: foregroundColor,
        type: 'dot',
      },
    };

    // Create new instance or update existing
    if (!qrInstanceRef.current) {
      qrInstanceRef.current = new QRCodeStyling(qrConfig);
      if (qrContainerRef.current) {
        qrContainerRef.current.innerHTML = '';
        qrInstanceRef.current.append(qrContainerRef.current);
      }
    } else {
      qrInstanceRef.current.update(qrConfig);
    }

    setIsMasked(!!selectedMask);
  }, [url, size, foregroundColor, backgroundColor, dotStyle, cornerEyeStyle, isTransparent]);

  /**
   * Apply mask using custom hook
   * Injects SVG clipPath and wraps QR modules
   * Triggered when selectedMask or safetyMargin changes
   */
  useMaskedQR({
    containerRef: qrContainerRef,
    qrInstance: qrInstanceRef.current,
    maskId: selectedMask,
    qrSize: size,
    isValid,
  });

  /**
   * Handle PNG download
   * Uses masked SVG if mask is active, otherwise QR instance
   */
  const handleDownloadPNG = async () => {
    if (!qrInstanceRef.current && !qrContainerRef.current) return;
    setIsDownloading(true);

    try {
      const svg = getMaskedSVGElement(qrContainerRef.current);
      if (selectedMask && svg) {
        const svgString = serializeMaskedSVG(svg);
        const link = document.createElement('a');
        link.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
        link.download = 'qr-masked.png';
        
        // Convert SVG to PNG using canvas
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          
          const pngLink = document.createElement('a');
          pngLink.href = canvas.toDataURL('image/png');
          pngLink.download = 'qr-masked.png';
          pngLink.click();
          
          onDownloadSuccess?.('Masked QR code downloaded as PNG');
          setIsDownloading(false);
        };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
      } else {
        const result = await downloadQRCodePNG(qrInstanceRef.current);
        setIsDownloading(false);
        if (result.success) {
          onDownloadSuccess?.('QR code downloaded as PNG');
        } else {
          onDownloadError?.('Failed to download PNG');
        }
      }
    } catch (error) {
      console.error('PNG download error:', error);
      onDownloadError?.('Failed to download PNG');
      setIsDownloading(false);
    }
  };

  /**
   * Handle JPG download
   * Uses masked SVG if mask is active, otherwise QR instance
   */
  const handleDownloadJPG = async () => {
    if (!qrInstanceRef.current && !qrContainerRef.current) return;
    setIsDownloading(true);

    try {
      const svg = getMaskedSVGElement(qrContainerRef.current);
      if (selectedMask && svg) {
        const svgString = serializeMaskedSVG(svg);
        
        // Convert SVG to JPG using canvas
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          
          const jpgLink = document.createElement('a');
          jpgLink.href = canvas.toDataURL('image/jpeg', 0.95);
          jpgLink.download = 'qr-masked.jpg';
          jpgLink.click();
          
          onDownloadSuccess?.('Masked QR code downloaded as JPG');
          setIsDownloading(false);
        };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
      } else {
        const result = await downloadQRCodeJPG(qrInstanceRef.current);
        setIsDownloading(false);
        if (result.success) {
          onDownloadSuccess?.('QR code downloaded as JPG');
        } else {
          onDownloadError?.('Failed to download JPG');
        }
      }
    } catch (error) {
      console.error('JPG download error:', error);
      onDownloadError?.('Failed to download JPG');
      setIsDownloading(false);
    }
  };

  /**
   * Handle SVG download
   * Downloads the masked SVG if mask is active, otherwise QR instance
   */
  const handleDownloadSVG = async () => {
    if (!qrInstanceRef.current && !qrContainerRef.current) return;
    setIsDownloading(true);

    try {
      const svg = getMaskedSVGElement(qrContainerRef.current);
      if (selectedMask && svg) {
        const svgString = serializeMaskedSVG(svg);
        const link = document.createElement('a');
        link.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
        link.download = 'qr-masked.svg';
        link.click();
        onDownloadSuccess?.('Masked QR code downloaded as SVG');
      } else {
        const result = await downloadQRCodeSVG(qrInstanceRef.current);
        if (result.success) {
          onDownloadSuccess?.('QR code downloaded as SVG');
        } else {
          onDownloadError?.('Failed to download SVG');
        }
      }
    } catch (error) {
      console.error('SVG download error:', error);
      onDownloadError?.('Failed to download SVG');
    }
    setIsDownloading(false);
  };

  return (
    <>
      <div className="w-full flex flex-col justify-center items-center">
        {/* Title Section - Center Aligned */}
        <div className="text-center mb-8 w-full">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            {isValid ? 'QR Code Preview' : 'Enter a valid URL'}
          </h2>
          {isValid && (
            <p className={`text-xs sm:text-sm md:text-base mt-2 ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}>
              {size}×{size} pixels • Ready to export
            </p>
          )}
        </div>

        {/* Mask Warnings */}
        {isMasked && maskWarnings.length > 0 && (
          <div className="w-full px-4 sm:px-0 mb-6">
            <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-300 dark:border-yellow-700 rounded-lg p-4">
              <p className="text-sm sm:text-base font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                ⚠️ Mask Safety Warnings
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-yellow-700 dark:text-yellow-300">
                {maskWarnings.map((warning, idx) => (
                  <li key={idx}>{warning}</li>
                ))}
              </ul>
              <p className="text-xs sm:text-sm text-yellow-700 dark:text-yellow-300 mt-2">
                💡 Test scanning on multiple devices before production use.
              </p>
            </div>
          </div>
        )}

        {/* QR Preview Container - Center Aligned */}
        <div className="flex justify-center items-center w-full mb-8 px-4 sm:px-0">
          <div
            className={`flex justify-center items-center p-6 sm:p-8 rounded-xl transition-all w-full max-w-full ${
              isValid
                ? isDarkMode
                  ? 'bg-slate-800 border-2 border-slate-700 shadow-2xl'
                  : 'bg-slate-50 border-2 border-slate-200 shadow-lg'
                : isDarkMode
                ? 'bg-slate-800 border-2 border-slate-700'
                : 'bg-slate-100 border-2 border-slate-300'
            }`}
          >
            {isValid ? (
              <div
                ref={qrContainerRef}
                className="flex justify-center items-center w-full max-w-full overflow-hidden"
                style={{ minWidth: 0 }}
              />
            ) : (
              <div className="text-center py-16 px-4 w-full">
                <svg
                  className={`w-16 sm:w-20 h-16 sm:h-20 mx-auto mb-4 max-w-full ${
                    isDarkMode ? 'text-slate-500' : 'text-slate-300'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 9v2m0 4v2m0 4v2M8 5h8m-8 12h8M6 3h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2z"
                  />
                </svg>
                <p className={`text-xs sm:text-sm ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  QR code will appear here
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons - Center Aligned */}
        {isValid && (
          <>
            {/* Download Buttons */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 w-full px-4 sm:px-0">
              <button
                onClick={handleDownloadPNG}
                disabled={isDownloading}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg font-medium text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${
                  isDarkMode
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
                aria-label="Download QR code as PNG"
              >
                <span>📥</span>
                PNG
              </button>
              <button
                onClick={handleDownloadJPG}
                disabled={isDownloading}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg font-medium text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${
                  isDarkMode
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
                aria-label="Download QR code as JPG"
              >
                <span>📥</span>
                JPG
              </button>
              <button
                onClick={handleDownloadSVG}
                disabled={isDownloading}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg font-medium text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${
                  isDarkMode
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
                aria-label="Download QR code as SVG"
              >
                <span>📥</span>
                SVG
              </button>
              <button
                onClick={() => setIsZoomOpen(true)}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg font-medium text-sm sm:text-base transition-all whitespace-nowrap ${
                  isDarkMode
                    ? 'bg-slate-700 hover:bg-slate-600 text-slate-200'
                    : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                }`}
                aria-label="Preview QR code in full screen"
              >
                <span>🔍</span>
                Preview
              </button>
            </div>

            {/* Status Badge */}
            <div className="w-full flex justify-center px-4 sm:px-0">
              <div className="inline-block p-3 rounded-lg bg-green-500 bg-opacity-10 border border-green-500 border-opacity-30">
                <p className="text-green-600 dark:text-green-400 text-sm text-center font-medium">
                  ✓ Ready to export
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Zoom Modal */}
      <Modal
        isOpen={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        title="Full Screen QR Preview"
      >
        <div className="flex justify-center p-8">
          <div
            id="qr-zoom-container"
            className="bg-white rounded-lg p-6"
          />
        </div>
      </Modal>
    </>
  );
}

export default QRPreview;
