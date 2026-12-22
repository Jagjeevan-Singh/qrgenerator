/**
 * Download Utilities
 * Helper functions for exporting QR codes in different formats
 * Supports both standard and masked QR codes
 */

/**
 * Download QR Code as PNG
 * Uses qr-code-styling library's built-in download method
 * For masked QR: exports the masked SVG as PNG
 */
export const downloadQRCodePNG = async (qrInstance, filename = 'qrcode.png') => {
  try {
    await qrInstance.download({ name: filename, extension: 'png' });
    return { success: true };
  } catch (error) {
    console.error('Error downloading PNG:', error);
    return { success: false, error };
  }
};

/**
 * Download masked SVG as PNG
 * Converts masked SVG to PNG using canvas
 */
export const downloadMaskedSVGAsPNG = async (
  svgElement,
  filename = 'qrcode-masked.png'
) => {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    // Create SVG blob
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);

      // Download
      canvas.toBlob((pngBlob) => {
        const downloadUrl = URL.createObjectURL(pngBlob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
      }, 'image/png');
    };

    img.src = url;
    return { success: true };
  } catch (error) {
    console.error('Error downloading masked SVG as PNG:', error);
    return { success: false, error };
  }
};

/**
 * Download QR Code as JPEG
 * Converts SVG to canvas then to JPEG blob
 */
export const downloadQRCodeJPG = async (qrInstance, filename = 'qrcode.jpg') => {
  try {
    await qrInstance.download({ name: filename, extension: 'jpg' });
    return { success: true };
  } catch (error) {
    console.error('Error downloading JPG:', error);
    return { success: false, error };
  }
};

/**
 * Download masked SVG as JPG
 * Converts masked SVG to JPG using canvas
 */
export const downloadMaskedSVGAsJPG = async (
  svgElement,
  filename = 'qrcode-masked.jpg'
) => {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    // Create SVG blob with white background for JPG
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);

      // Download
      canvas.toBlob(
        (jpgBlob) => {
          const downloadUrl = URL.createObjectURL(jpgBlob);
          const link = document.createElement('a');
          link.href = downloadUrl;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(downloadUrl);
        },
        'image/jpeg',
        0.95
      );
    };

    img.src = url;
    return { success: true };
  } catch (error) {
    console.error('Error downloading masked SVG as JPG:', error);
    return { success: false, error };
  }
};

/**
 * Download QR Code as SVG
 * Exports vector format for scalability
 */
export const downloadQRCodeSVG = async (qrInstance, filename = 'qrcode.svg') => {
  try {
    await qrInstance.download({ name: filename, extension: 'svg' });
    return { success: true };
  } catch (error) {
    console.error('Error downloading SVG:', error);
    return { success: false, error };
  }
};

/**
 * Download masked SVG directly
 * Preserves mask and clipPath in exported SVG
 */
export const downloadMaskedSVG = async (svgElement, filename = 'qrcode-masked.svg') => {
  try {
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    return { success: true };
  } catch (error) {
    console.error('Error downloading masked SVG:', error);
    return { success: false, error };
  }
};

/**
 * Copy text to clipboard with fallback
 */
export const copyToClipboard = async (text) => {
  try {
    // Try modern clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return { success: true };
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return { success: true };
    }
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    return { success: false, error };
  }
};
