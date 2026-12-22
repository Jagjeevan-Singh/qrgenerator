/**
 * Mask Shape Definitions Bridge
 * Maps old API to new maskPaths.js implementation
 * Exports for UI components (MaskShapeSelector, validation, etc)
 */

import { 
  animalMasks as animalMaskPaths,
  techMasks as techMaskPaths,
  getMaskPathData as getMaskPathDataFromPaths,
} from './maskPaths.js';

/**
 * Build combined allMasks object from maskPaths
 * Maintains compatibility with existing UI components
 */
export const allMasks = {};

// Add animal masks
Object.entries(animalMaskPaths).forEach(([id, maskData]) => {
  allMasks[id] = {
    id,
    name: maskData.name,
    category: 'animal',
    instruction: maskData.instruction,
    path: maskData.path,
  };
});

// Add tech masks
Object.entries(techMaskPaths).forEach(([id, maskData]) => {
  allMasks[id] = {
    id,
    name: maskData.name,
    category: 'tech',
    instruction: maskData.instruction,
    path: maskData.path,
  };
});

/**
 * Get mask path by ID
 * Returns the SVG path string for use in mask application
 *
 * @param {string} maskId - Mask identifier
 * @returns {string} SVG path string
 */
export const getMaskPath = (maskId) => {
  const maskData = getMaskPathDataFromPaths(maskId);
  if (!maskData) return null;
  return maskData.path;
};

/**
 * Get masks by category
 * Filters allMasks by category ('animal' or 'tech')
 *
 * @param {string} category - 'animal' or 'tech'
 * @returns {object} Masks in category
 */
export const getMasksByCategory = (category) => {
  return Object.entries(allMasks).reduce((acc, [key, mask]) => {
    if (mask.category === category) {
      acc[key] = mask;
    }
    return acc;
  }, {});
};

/**
 * Get all mask names for dropdown
 * Returns array of mask options with id and name
 *
 * @returns {array} List of mask options
 */
export const getMaskOptions = () => {
  return Object.entries(allMasks).map(([key, mask]) => ({
    id: key,
    name: mask.name,
    category: mask.category,
  }));
};

export default allMasks;

