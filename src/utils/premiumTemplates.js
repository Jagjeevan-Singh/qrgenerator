/**
 * Premium QR Code Templates
 * Advanced styling with preset colors, dot styles, corner styles, and masks
 * Includes Cyberpunk, Terminal, Hologram, Circuit Board, and Matrix themes
 */

export const premiumTemplates = {
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    description: 'Neon magenta & cyan with glow',
    icon: '⚡',
    color: 'from-pink-500 via-purple-600 to-cyan-500',
    config: {
      foreground: '#ff006e', // Neon magenta
      background: '#0a0e27', // Dark cyberpunk blue
      dotStyle: 'rounded',
      cornerStyle: 'extra-rounded',
      transparent: false,
      gradient: true,
      useGradient: true,
      mask: 'roundedBadge', // Optional mask
      filterGlow: true,
      animation: 'pulse', // subtle pulse animation
    },
    cssFilter: 'drop-shadow(0 0 8px #ff006e) drop-shadow(0 0 16px #00d4ff)',
  },
  terminal: {
    id: 'terminal',
    name: 'Terminal',
    description: 'Classic terminal with monospace green',
    icon: '💻',
    color: 'from-green-400 to-green-600',
    config: {
      foreground: '#00ff00', // Terminal green
      background: '#000000', // Pure black
      dotStyle: 'square',
      cornerStyle: 'square',
      transparent: false,
      gradient: false,
      useGradient: false,
      mask: 'terminal', // Terminal window mask
      animation: 'none',
    },
    monospaceLabel: true,
    fontFamily: 'monospace',
  },
  hologram: {
    id: 'hologram',
    name: 'Hologram Tech',
    description: 'Blue gradient with soft glow',
    icon: '🌀',
    color: 'from-blue-300 via-cyan-400 to-blue-600',
    config: {
      foreground: '#00d4ff', // Cyan
      background: '#0f1729', // Deep blue
      dotStyle: 'dots',
      cornerStyle: 'circle',
      transparent: false,
      gradient: true,
      useGradient: true,
      mask: 'hexagon',
      filterGlow: true,
      animation: 'shimmer',
    },
    cssFilter: 'drop-shadow(0 0 12px #00d4ff)',
    glassmorphism: true,
  },
  circuitBoard: {
    id: 'circuitBoard',
    name: 'Circuit Board',
    description: 'Dark green with lime modules',
    icon: '🔌',
    color: 'from-green-500 to-lime-400',
    config: {
      foreground: '#bfff00', // Lime
      background: '#0d1e0d', // Dark green
      dotStyle: 'dots',
      cornerStyle: 'square',
      transparent: false,
      gradient: false,
      useGradient: false,
      mask: 'circuit',
      animation: 'none',
    },
    borderStyle: 'tech',
  },
  matrix: {
    id: 'matrix',
    name: 'Matrix',
    description: 'Vertical fade green on black',
    icon: '📡',
    color: 'from-green-600 via-green-500 to-green-400',
    config: {
      foreground: '#00ff41', // Matrix green
      background: '#000000', // Pure black
      dotStyle: 'square',
      cornerStyle: 'square',
      transparent: false,
      gradient: true,
      useGradient: true,
      mask: null,
      animation: 'fall', // vertical falling effect simulation
    },
    cssFilter: 'drop-shadow(0 0 4px #00ff41)',
    fontFamily: 'monospace',
  },
};

/**
 * Get template by ID
 * @param {string} templateId - Template identifier
 * @returns {object} Template configuration
 */
export const getTemplate = (templateId) => {
  return premiumTemplates[templateId];
};

/**
 * Get all template options for selector
 * @returns {array} List of template options
 */
export const getTemplateOptions = () => {
  return Object.values(premiumTemplates).map((template) => ({
    id: template.id,
    name: template.name,
    description: template.description,
    icon: template.icon,
    color: template.color,
  }));
};

/**
 * Apply template configuration to QR state
 * @param {object} template - Template configuration
 * @returns {object} State updates to apply
 */
export const applyTemplateConfig = (template) => {
  if (!template) return {};

  return {
    foregroundColor: template.config.foreground,
    backgroundColor: template.config.background,
    dotStyle: template.config.dotStyle,
    cornerEyeStyle: template.config.cornerStyle,
    isTransparent: template.config.transparent,
    useGradient: template.config.useGradient || template.config.gradient,
    selectedMask: template.config.mask || null,
    templateId: template.id,
    animationStyle: template.config.animation || 'none',
  };
};

export default premiumTemplates;
