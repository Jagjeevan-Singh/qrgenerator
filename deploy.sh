#!/bin/bash
# Smart QR Generator - Deployment Guide
# Production-ready React + Vite application

echo "🚀 Smart QR Generator - Build & Deployment"
echo "==========================================="
echo ""

# Check Node version
echo "✓ Node version:"
node --version
echo ""

# Check npm version
echo "✓ NPM version:"
npm --version
echo ""

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build production
echo ""
echo "🔨 Building for production..."
npm run build
echo ""

# Check build output
if [ -d "dist" ]; then
    echo "✓ Build successful!"
    echo ""
    echo "📊 Build size:"
    du -sh dist/
    echo ""
    
    echo "📁 Build contents:"
    find dist -type f -exec ls -lh {} \;
    echo ""
    
    echo "✅ Ready for deployment!"
    echo ""
    echo "📝 Next steps:"
    echo "1. Copy dist/ folder to your hosting provider"
    echo "2. Configure SEO as needed (og:image, etc)"
    echo "3. Set cache headers for assets"
    echo ""
    echo "💡 Deployment options:"
    echo "   - Vercel: vercel deploy"
    echo "   - Netlify: netlify deploy"
    echo "   - GitHub Pages: git push"
    echo "   - AWS S3: aws s3 cp dist/ s3://bucket --recursive"
    echo ""
else
    echo "❌ Build failed!"
    exit 1
fi
