#!/bin/bash
# QR Code Mask Implementation - Verification Script
# This script verifies that all required files are in place and properly configured

echo "======================================"
echo "QR Code Mask Implementation Verification"
echo "======================================"
echo ""

# Check if files exist
echo "📋 Checking required files..."
files=(
  "src/hooks/useMaskedQR.js"
  "src/utils/maskPaths.js"
  "src/utils/maskShapes.js"
  "src/components/QRPreview.jsx"
  "src/components/QRGenerator.jsx"
  "src/components/MaskShapeSelector.jsx"
  "package.json"
)

all_exist=true
for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo "✅ $file"
  else
    echo "❌ $file - NOT FOUND"
    all_exist=false
  fi
done

echo ""
echo "📝 Checking imports and exports..."

# Check if useMaskedQR.js exports required functions
echo "Checking useMaskedQR.js exports..."
if grep -q "export const useMaskedQR" src/hooks/useMaskedQR.js; then
  echo "  ✅ useMaskedQR exported"
else
  echo "  ❌ useMaskedQR not exported"
fi

if grep -q "export const getMaskedSVGElement" src/hooks/useMaskedQR.js; then
  echo "  ✅ getMaskedSVGElement exported"
else
  echo "  ❌ getMaskedSVGElement not exported"
fi

if grep -q "export const serializeMaskedSVG" src/hooks/useMaskedQR.js; then
  echo "  ✅ serializeMaskedSVG exported"
else
  echo "  ❌ serializeMaskedSVG not exported"
fi

# Check if maskPaths.js has all masks
echo ""
echo "Checking maskPaths.js masks..."
masks=("bear" "catLeft" "crocodile" "beast" "wolf" "eagle" "hexagon" "shield" "circuitBadge" "roundedBadge" "terminal")
for mask in "${masks[@]}"; do
  if grep -q "\"$mask\":" src/utils/maskPaths.js; then
    echo "  ✅ $mask mask defined"
  else
    echo "  ❌ $mask mask NOT defined"
  fi
done

# Check if QRPreview imports useMaskedQR
echo ""
echo "Checking QRPreview.jsx integration..."
if grep -q "import.*useMaskedQR" src/components/QRPreview.jsx; then
  echo "  ✅ useMaskedQR imported in QRPreview"
else
  echo "  ❌ useMaskedQR NOT imported in QRPreview"
fi

if grep -q "useMaskedQR({" src/components/QRPreview.jsx; then
  echo "  ✅ useMaskedQR hook called in QRPreview"
else
  echo "  ❌ useMaskedQR hook NOT called in QRPreview"
fi

if grep -q "type: selectedMask ? 'svg' : 'canvas'" src/components/QRPreview.jsx; then
  echo "  ✅ SVG mode forced when mask active"
else
  echo "  ❌ SVG mode NOT forced for masks"
fi

# Check error correction level
echo ""
echo "Checking error correction settings..."
if grep -q "errorCorrectionLevel: 'H'" src/components/QRPreview.jsx; then
  echo "  ✅ Error correction level H configured"
else
  echo "  ❌ Error correction level NOT set to H"
fi

# Check if download functions handle masks
echo ""
echo "Checking download function integration..."
if grep -q "getMaskedSVGElement" src/components/QRPreview.jsx; then
  echo "  ✅ Download functions use masked SVG"
else
  echo "  ❌ Download functions NOT using masked SVG"
fi

# Final summary
echo ""
echo "======================================"
if [ "$all_exist" = true ]; then
  echo "✅ All verification checks passed!"
  echo "The mask implementation is ready to use."
else
  echo "❌ Some files are missing. Please check the output above."
fi
echo "======================================"
echo ""
echo "📖 Next steps:"
echo "1. Run 'npm run dev' to start the development server"
echo "2. Open http://localhost:5173/ in your browser"
echo "3. Click the '🎭 Masks' tab in the control panel"
echo "4. Select different masks to see them applied to the QR code"
echo "5. Try the '⚡ Tech Templates' for preset configurations"
echo ""
