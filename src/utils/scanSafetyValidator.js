/**
 * QR Scan Safety Validator — Production Version
 * Aligned with maskPaths.js mask IDs + safety config
 */

import { getMaskSafety } from "./maskPaths";

/* ---------------- FINDER PATTERN CONSTANTS ---------------- */

const FINDER_SIZE = 7;

/* ---------------- MAIN VALIDATOR ---------------- */

export function validateMaskSafety({
  maskId = null,
  qrSize = 400,
  moduleCount = 21,
}) {
  const result = {
    isSafe: true,
    warnings: [],
    recommendations: [],
    overrides: null,
  };

  if (!maskId || maskId === "square") {
    return result;
  }

  const safety = getMaskSafety(maskId);

  result.overrides = {
    errorCorrectionLevel: safety.ecc,
    margin: safety.margin,
    scale: safety.scale,
  };

  // animal masks = higher risk
  if (safety.ecc === "H") {
    result.warnings.push(
      "Animal mask detected — high error correction applied automatically."
    );
  }

  if (safety.scale < 0.85) {
    result.warnings.push(
      "Aggressive mask shape — finder patterns may be partially clipped."
    );
    result.isSafe = false;
  }

  result.recommendations.push(
    `Using ECC=${safety.ecc}, margin=${safety.margin}px for scan safety`
  );

  return result;
}

/* ---------------- QUIET ZONE ---------------- */

export function calculateQuietZone(marginPixels, qrSize, moduleCount) {
  const moduleSize = qrSize / moduleCount;

  return {
    pixels: marginPixels,
    modules: Math.round(marginPixels / moduleSize),
    valid: marginPixels >= moduleSize * 4,
  };
}

/* ---------------- MARGIN RECOMMENDER ---------------- */

export function recommendSafetyMargin(maskId) {
  const safety = getMaskSafety(maskId);

  return {
    recommended: safety.margin,
    ecc: safety.ecc,
    scale: safety.scale,
    reason: `Mask ${maskId} requires elevated margin + ECC`,
  };
}

/* ---------------- SCALE VALIDATOR ---------------- */

export function validateScale(maskId, scale) {
  const safety = getMaskSafety(maskId);
  const maxSafe = safety.scale;

  return {
    maxSafe,
    needsAdjustment: scale > maxSafe,
    recommended: maxSafe,
    warning:
      scale > maxSafe
        ? `Scale too large for ${maskId}. Reduce to ${maxSafe}`
        : "Scale within safe range",
  };
}

/* ---------------- FINDER VISIBILITY ---------------- */

export function checkFinderPatternVisibility(maskId) {
  const safety = getMaskSafety(maskId);

  if (safety.scale >= 0.88) {
    return {
      allVisible: true,
      warnings: [],
    };
  }

  return {
    allVisible: false,
    warnings: [
      "Mask scale is tight — some finder area may be clipped.",
      "Increase margin or reduce mask scale.",
    ],
  };
}

/* ---------------- EXPORT ---------------- */

export default {
  validateMaskSafety,
  calculateQuietZone,
  recommendSafetyMargin,
  validateScale,
  checkFinderPatternVisibility,
};
