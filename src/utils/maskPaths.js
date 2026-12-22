/**
 * Mask Path Definitions
 * SVG path strings for QR code mask shapes
 * All paths normalized to viewBox="0 0 1000 1000"
 * Used for clipPath masking while preserving QR integrity
 */

/**
 * Animal mask paths
 */
export const animalMasks = {
  bear: {
    name: 'Bear Head',
    path: `
      M 500 100 
      C 650 100 750 150 800 250 
      C 820 290 830 340 830 400
      C 830 550 750 680 620 750
      L 550 800
      L 450 800
      L 380 750
      C 250 680 170 550 170 400
      C 170 340 180 290 200 250
      C 250 150 350 100 500 100
      M 280 350
      C 250 350 230 375 230 410
      C 230 445 250 470 280 470
      C 310 470 330 445 330 410
      C 330 375 310 350 280 350
      M 720 350
      C 690 350 670 375 670 410
      C 670 445 690 470 720 470
      C 750 470 770 445 770 410
      C 770 375 750 350 720 350
    `,
    instruction: 'Bear head silhouette',
  },

  catLeft: {
    name: 'Cat Left',
    path: `
      M 200 400
      L 250 150
      L 280 120
      L 300 160
      L 340 100
      L 370 160
      L 420 140
      L 380 250
      C 380 250 400 300 400 400
      C 400 600 350 800 200 850
      C 200 700 200 550 200 400
      M 400 400
      L 800 350
      C 850 350 900 375 900 430
      C 900 600 820 800 650 850
      C 750 750 800 600 800 430
      C 800 400 770 375 730 375
    `,
    instruction: 'Cat body facing left',
  },

  crocodile: {
    name: 'Crocodile Profile',
    path: `
      M 150 500
      L 250 450
      L 400 420
      L 550 410
      L 700 415
      L 850 440
      C 880 450 900 480 900 520
      L 850 550
      L 700 560
      L 550 560
      L 400 560
      L 250 560
      L 150 550
      C 120 540 100 520 100 500
      M 250 500
      L 250 700
      L 200 730
      L 170 680
      M 850 500
      L 850 700
      L 900 730
      L 930 680
    `,
    instruction: 'Crocodile profile',
  },

  beast: {
    name: 'Beast Face',
    path: `
      M 500 80
      C 650 80 770 140 850 240
      L 810 270
      C 840 310 860 380 860 460
      C 860 600 810 720 720 800
      L 650 860
      L 580 830
      C 550 850 520 860 500 860
      C 480 860 450 850 420 830
      L 350 860
      L 280 800
      C 190 720 140 600 140 460
      C 140 380 160 310 190 270
      L 150 240
      C 230 140 350 80 500 80
      M 320 300
      C 290 300 270 330 270 370
      C 270 410 290 440 320 440
      C 350 440 370 410 370 370
      C 370 330 350 300 320 300
      M 680 300
      C 650 300 630 330 630 370
      C 630 410 650 440 680 440
      C 710 440 730 410 730 370
      C 730 330 710 300 680 300
    `,
    instruction: 'Beast face style',
  },

  wolf: {
    name: 'Wolf Head',
    path: `
      M 500 100
      C 600 100 690 150 750 230
      L 710 270
      C 740 310 760 380 760 460
      C 760 620 700 750 600 830
      L 530 880
      L 500 870
      L 470 880
      L 400 830
      C 300 750 240 620 240 460
      C 240 380 260 310 290 270
      L 250 230
      C 310 150 400 100 500 100
      M 320 220
      L 280 250
      L 260 180
      C 280 170 310 170 320 220
      M 680 220
      L 720 250
      L 740 180
      C 720 170 690 170 680 220
      M 280 380
      C 260 380 245 400 245 425
      C 245 450 260 470 280 470
      C 300 470 315 450 315 425
      C 315 400 300 380 280 380
      M 720 380
      C 700 380 685 400 685 425
      C 685 450 700 470 720 470
      C 740 470 755 450 755 425
      C 755 400 740 380 720 380
    `,
    instruction: 'Wolf head mask',
  },

  eagle: {
    name: 'Eagle Head',
    path: `
      M 500 150
      C 580 150 650 190 700 250
      L 740 230
      L 780 270
      L 740 300
      C 770 360 790 450 790 550
      C 790 700 730 830 630 900
      L 500 950
      L 370 900
      C 270 830 210 700 210 550
      C 210 450 230 360 260 300
      L 220 270
      L 260 230
      L 300 250
      C 350 190 420 150 500 150
      M 500 350
      C 480 350 465 370 465 395
      C 465 420 480 440 500 440
      C 520 440 535 420 535 395
      C 535 370 520 350 500 350
      M 300 700
      L 270 730
      L 290 770
      M 700 700
      L 730 730
      L 710 770
    `,
    instruction: 'Eagle head mask',
  },
};

/**
 * Tech mask paths
 */
export const techMasks = {
  hexagon: {
    name: 'Hexagon',
    path: `
      M 500 100
      L 850 300
      L 850 700
      L 500 900
      L 150 700
      L 150 300
      Z
    `,
    instruction: 'Hexagon tech mask',
  },

  shield: {
    name: 'Shield',
    path: `
      M 500 80
      C 650 80 770 140 850 220
      C 880 400 830 600 500 880
      C 170 600 120 400 150 220
      C 230 140 350 80 500 80
      Z
    `,
    instruction: 'Shield-shaped mask',
  },

  circuitBadge: {
    name: 'Circuit Badge',
    path: `
      M 200 200
      L 800 200
      C 880 200 920 240 920 320
      L 920 680
      C 920 760 880 800 800 800
      L 200 800
      C 120 800 80 760 80 680
      L 80 320
      C 80 240 120 200 200 200
      M 150 250
      C 120 250 100 270 100 300
      C 100 330 120 350 150 350
      C 180 350 200 330 200 300
      C 200 270 180 250 150 250
      M 850 250
      C 820 250 800 270 800 300
      C 800 330 820 350 850 350
      C 880 350 900 330 900 300
      C 900 270 880 250 850 250
      M 150 650
      C 120 650 100 670 100 700
      C 100 730 120 750 150 750
      C 180 750 200 730 200 700
      C 200 670 180 650 150 650
      M 850 650
      C 820 650 800 670 800 700
      C 800 730 820 750 850 750
      C 880 750 900 730 900 700
      C 900 670 880 650 850 650
    `,
    instruction: 'Circuit board shape',
  },

  roundedBadge: {
    name: 'Rounded Badge',
    path: `
      M 300 150
      L 700 150
      C 820 150 880 210 880 330
      L 880 670
      C 880 790 820 850 700 850
      L 300 850
      C 180 850 120 790 120 670
      L 120 330
      C 120 210 180 150 300 150
      Z
    `,
    instruction: 'Rounded tech badge',
  },

  terminal: {
    name: 'Terminal Window',
    path: `
      M 150 150
      L 850 150
      C 900 150 950 200 950 250
      L 950 850
      C 950 900 900 950 850 950
      L 150 950
      C 100 950 50 900 50 850
      L 50 250
      C 50 200 100 150 150 150
      M 150 150
      L 850 150
      L 850 250
      L 150 250
      Z
      M 200 200
      C 170 200 150 220 150 250
      C 150 280 170 300 200 300
      C 230 300 250 280 250 250
      C 250 220 230 200 200 200
      M 300 200
      C 270 200 250 220 250 250
      C 250 280 270 300 300 300
      C 330 300 350 280 350 250
      C 350 220 330 200 300 200
      M 400 200
      C 370 200 350 220 350 250
      C 350 280 370 300 400 300
      C 430 300 450 280 450 250
      C 450 220 430 200 400 200
    `,
    instruction: 'Terminal window shape',
  },
};

/**
 * Get mask path by ID
 * @param {string} maskId - Mask identifier (e.g., 'bear', 'hexagon')
 * @returns {object|null} Mask object with name and path
 */
export const getMaskPathData = (maskId) => {
  return animalMasks[maskId] || techMasks[maskId] || null;
};

/**
 * Get all available masks
 * @returns {array} Array of all mask objects {id, name, path, instruction, category}
 */
export const getAllMasks = () => {
  const allMasks = [];

  Object.entries(animalMasks).forEach(([id, mask]) => {
    allMasks.push({
      id,
      ...mask,
      category: 'animal',
    });
  });

  Object.entries(techMasks).forEach(([id, mask]) => {
    allMasks.push({
      id,
      ...mask,
      category: 'tech',
    });
  });

  return allMasks;
};

/**
 * Get masks by category
 * @param {string} category - 'animal' or 'tech'
 * @returns {object} Masks in category
 */
export const getMasksByCategory = (category) => {
  return category === 'animal' ? animalMasks : techMasks;
};

/**
 * Get safety configuration for a mask
 * @param {string} maskId - Mask identifier
 * @returns {object} Safety config {ecc, margin, scale}
 */
export const getMaskSafety = (maskId) => {
  if (!maskId || maskId === 'square') {
    return { ecc: 'M', margin: 4, scale: 1.0 };
  }

  const isAnimal = maskId in animalMasks;
  const isTech = maskId in techMasks;

  if (isAnimal) {
    return { ecc: 'H', margin: 36, scale: 0.82 };
  } else if (isTech) {
    return { ecc: 'H', margin: 24, scale: 0.88 };
  } else {
    // Fallback
    return { ecc: 'H', margin: 24, scale: 0.88 };
  }
};

export default { animalMasks, techMasks, getMaskPathData, getAllMasks, getMasksByCategory, getMaskSafety };
