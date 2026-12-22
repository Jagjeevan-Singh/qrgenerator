/**
 * useMaskedQR Hook
 * Manages SVG QR rendering with mask application
 * Handles SVG mode forcing, clipPath injection, and mask scaling
 */

import { useEffect, useRef } from 'react';
import { getMaskPathData } from '../utils/maskPaths';

/**
 * Calculate safety margin scaling
 * Masks should scale to 82-88% of container to protect finder patterns
 * Finder patterns are at corners: 0-70 pixels in 400px QR (17.5%)
 *
 * @param {string} maskId - Selected mask ID
 * @returns {number} Scale percentage (82-100)
 */
const calculateMaskScale = (maskId) => {
  // Tech masks are safer - use higher scale
  const techMasks = ['hexagon', 'shield', 'circuitBadge', 'roundedBadge', 'terminal'];
  if (techMasks.includes(maskId)) {
    return 88; // 88% scale for tech
  }

  // Animal masks need more margin for safety
  const aggressiveMasks = ['catLeft', 'crocodile', 'eagle'];
  if (aggressiveMasks.includes(maskId)) {
    return 82; // 82% scale for aggressive masks
  }

  return 85; // 85% default scale
};

/**
 * Apply SVG clipPath mask to QR code
 * Injects defs with clipPath and wraps QR group
 *
 * @param {HTMLElement} container - QR container element
 * @param {string} maskId - Selected mask identifier
 * @param {number} qrSize - QR size in pixels
 */
const applyMaskToSvg = (container, maskId, qrSize) => {
  if (!maskId) {
    console.log('No mask selected, displaying standard QR');
    return;
  }

  const maskData = getMaskPathData(maskId);
  if (!maskData) {
    console.error(`Mask not found: ${maskId}`);
    return;
  }

  const svg = container.querySelector('svg');
  if (!svg) {
    console.error('SVG element not found in container');
    return;
  }

  try {
    console.log(`🎭 Applying mask "${maskId}" to QR...`);
    // Remove existing defs if any
    const existingDefs = svg.querySelector('defs');
    if (existingDefs) {
      existingDefs.remove();
    }

    // Create defs with clipPath
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

    // Create clipPath element
    const clipPath = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
    clipPath.setAttribute('id', 'qr-mask-clip');

    // Calculate scaling for safety margin
    const scale = calculateMaskScale(maskId);
    const scaleFactor = scale / 100;
    const offsetX = (qrSize * (1 - scaleFactor)) / 2;
    const offsetY = (qrSize * (1 - scaleFactor)) / 2;

    // Create group to hold scaled mask path
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', `translate(${offsetX} ${offsetY}) scale(${scaleFactor})`);

    // Create path element from mask data
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', maskData.path.trim());
    path.setAttribute('fill', 'black'); // Black for visible area in mask

    g.appendChild(path);
    clipPath.appendChild(g);
    defs.appendChild(clipPath);

    // Insert defs at beginning of SVG
    svg.insertBefore(defs, svg.firstChild);

    // Find the main group containing QR modules and apply clip-path
    const mainGroup = svg.querySelector('g');
    if (mainGroup && !mainGroup.getAttribute('clip-path')) {
      mainGroup.setAttribute('clip-path', 'url(#qr-mask-clip)');
      console.log(`✓ Mask applied: ${maskId} (scale: ${scale}%, offset: ${offsetX}px)`);
      console.log(`  SVG size: ${qrSize}x${qrSize}px`);
      console.log(`  Mask scale factor: ${(scaleFactor * 100).toFixed(0)}%`);
    } else if (mainGroup) {
      // Update existing mask
      mainGroup.setAttribute('clip-path', 'url(#qr-mask-clip)');
      console.log(`✓ Mask updated: ${maskId}`);
    }
  } catch (error) {
    console.error('Error applying mask to SVG:', error);
  }
};

/**
 * useMaskedQR Hook
 * Manages masked QR rendering with safety validation
 *
 * @param {object} params - Hook parameters
 * @param {HTMLElement} params.containerRef - Reference to QR container
 * @param {object} params.qrInstance - QRCodeStyling instance
 * @param {string} params.maskId - Selected mask ID
 * @param {number} params.qrSize - QR code size in pixels
 * @param {boolean} params.isValid - Whether QR data is valid
 */
export const useMaskedQR = ({
  containerRef,
  qrInstance,
  maskId,
  qrSize = 400,
  isValid = true,
}) => {
  const maskAppliedRef = useRef(false);

  useEffect(() => {
    if (!isValid || !containerRef?.current) {
      console.log('useMaskedQR: Skipping - invalid or no container');
      return;
    }

    // Apply mask if selected and SVG is rendered
    if (maskId) {
      console.log(`useMaskedQR: Applying mask ${maskId}...`);
      // Give a small delay for SVG to render
      const timer = setTimeout(() => {
        applyMaskToSvg(containerRef.current, maskId, qrSize);
        maskAppliedRef.current = true;
      }, 50);

      return () => clearTimeout(timer);
    } else {
      console.log('useMaskedQR: No mask selected');
      maskAppliedRef.current = false;
    }
  }, [maskId, qrSize, isValid, containerRef]);

  return { maskAppliedRef };
};

/**
 * Get masked SVG element from container
 * Used for downloading masked QR codes
 *
 * @param {HTMLElement} container - QR container
 * @returns {SVGElement|null} SVG element with applied mask
 */
export const getMaskedSVGElement = (container) => {
  if (!container) return null;
  return container.querySelector('svg');
};

/**
 * Extract masked SVG as string
 * Used for SVG export and conversion
 *
 * @param {SVGElement} svg - SVG element
 * @returns {string} SVG as string
 */
export const serializeMaskedSVG = (svg) => {
  if (!svg) return null;
  return new XMLSerializer().serializeToString(svg);
};

/**
 * Convert masked SVG to canvas
 * Used for PNG/JPG export
 *
 * @param {SVGElement} svg - SVG element
 * @param {number} width - Canvas width
 * @param {number} height - Canvas height
 * @returns {Promise<HTMLCanvasElement>} Canvas element
 */
export const convertMaskedSVGToCanvas = async (svg, width = 400, height = 400) => {
  return new Promise((resolve, reject) => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      const svgString = serializeMaskedSVG(svg);
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        resolve(canvas);
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to convert SVG to canvas'));
      };

      img.src = url;
    } catch (error) {
      reject(error);
    }
  });
};

export default useMaskedQR;
