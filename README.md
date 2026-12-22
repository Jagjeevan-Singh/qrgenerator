# Smart QR Code Generator

A modern, production-ready React + Vite web application for generating customized QR codes with advanced styling options.

## ✨ Features

### Core Functionality
- 🔗 **Live QR Generation** - Real-time QR code updates as you type
- ✅ **URL Validation** - Built-in URL validation with helpful error messages
- 📥 **Multi-Format Export** - Download QR codes as PNG, JPG, or SVG
- 📋 **Copy to Clipboard** - Quick-copy URL functionality
- 🌙 **Dark/Light Mode** - Full theme support

### Customization Options

#### Colors
- 🎨 Foreground color picker with hex input
- 🎨 Background color picker with hex input
- ✨ Gradient effect toggle
- 🔷 Transparent background option

#### Shapes
- **Dot Styles**: Square, Rounded, Dots, Extra-Rounded
- **Corner Eyes**: Square, Circle, Rounded

#### Sizing
- 📏 Slider control (256px - 2048px)
- Quick preset buttons (256, 512, 1024, 2048)

#### Templates
Seven pre-designed style presets ready to apply instantly.

### Additional Features
- 🎯 Full-screen preview modal
- 🎛️ Tabbed control panel organization
- ↩️ Reset all settings button
- 📱 Fully responsive design (mobile, tablet, desktop)
- ♿ Complete accessibility support (WCAG 2.1)
- 🚀 Production-ready optimized build

## 🛠️ Tech Stack

- **Frontend**: React 19 with Hooks
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 with @tailwindcss/postcss
- **QR Generation**: qr-code-styling
- **Package Manager**: npm

## 📦 Installation

### Prerequisites
- Node.js 16+
- npm 7+

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

## 🚀 Production Deployment

### Build
```bash
npm run build
```

Creates optimized production build in `dist/` folder:
- Minified HTML, CSS, JavaScript
- SEO meta tags included
- Zero server requirements
- ~84KB total (gzipped)

### Deploy to Static Hosting

The app is **100% client-side** - deploy to any static host:

```bash
# Vercel
vercel deploy

# Netlify
netlify deploy

# GitHub Pages
git push origin main

# AWS S3
aws s3 cp dist/ s3://your-bucket --recursive

# Azure Static Web Apps
az staticwebapp upload --app-location ./dist
```

## 📚 Project Structure

```
src/
├── components/
│   ├── App.jsx                 # Main app with theme toggle
│   ├── QRGenerator.jsx         # Orchestrator component
│   ├── QRPreview.jsx           # QR display + downloads
│   ├── UrlInput.jsx            # URL validation input
│   ├── ColorControls.jsx       # Color customization
│   ├── ShapeControls.jsx       # Dot & corner styles
│   ├── SizeControl.jsx         # Size slider & presets
│   ├── TemplateSelector.jsx    # Style templates
│   ├── Tabs.jsx                # Tab navigation
│   ├── Toast.jsx               # Notifications
│   ├── Modal.jsx               # Preview modal
│   └── LoadingSpinner.jsx      # Loading indicator
├── utils/
│   └── downloadUtils.js        # Export utilities
├── App.jsx                     # Root component
├── main.jsx                    # React entry point
└── index.css                   # Tailwind setup
```

## ♿ Accessibility

- ✓ WCAG 2.1 Level AA compliant
- ✓ Semantic HTML structure
- ✓ ARIA labels and roles
- ✓ Keyboard navigation (Tab, Arrow, Home, End, Escape)
- ✓ Screen reader support
- ✓ Focus indicators
- ✓ Color contrast ratios

### Keyboard Shortcuts
- **Tab** - Navigate controls
- **Arrow Keys** - Navigate within groups and tabs
- **Home/End** - First/last tab
- **Space/Enter** - Activate buttons
- **Escape** - Close modals

## 🔒 Security & Privacy

- ✓ 100% client-side processing
- ✓ No data collection or tracking
- ✓ No server required
- ✓ Safe for sensitive URLs
- ✓ No external API calls

## 📈 Performance

### Build Size
- CSS: 6.76 kB (1.85 kB gzipped)
- JavaScript: 267 kB (82.14 kB gzipped)
- **Total: ~84 kB gzipped**

### Optimizations
- Persistent QR instance using useRef
- Efficient update pattern (no recreates)
- Minified production bundle
- CSS optimization via Tailwind
- Lazy component loading

## 🎨 Customization

### Change Default Colors
Edit `src/components/QRGenerator.jsx`:
```javascript
const [foregroundColor, setForegroundColor] = useState('#000000'); // Change this
const [backgroundColor, setBackgroundColor] = useState('#ffffff'); // Or this
```

### Modify QR Code Defaults
Edit `src/components/QRPreview.jsx` in the `qrConfig` object.

### Add New Templates
Edit `src/components/TemplateSelector.jsx` to add more presets.

## 🧪 Testing

```bash
# Development
npm run dev

# Production build
npm run build

# Verify build
ls -la dist/
```

### Test Checklist
- [ ] Enter and validate URLs
- [ ] Download PNG/JPG/SVG
- [ ] Copy URL to clipboard
- [ ] Apply templates
- [ ] Customize colors and shapes
- [ ] Resize QR code
- [ ] Reset settings
- [ ] Toggle dark mode
- [ ] Test on mobile (responsive)
- [ ] Keyboard navigation
- [ ] Preview modal

## 📊 Browser Support

- ✓ Chrome/Edge 90+
- ✓ Firefox 88+
- ✓ Safari 14+
- ✓ Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Build fails
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Dev server not starting
```bash
npm run dev -- --host
```

### Download not working
- Check browser console for errors
- Verify qr-code-styling is installed: `npm list qr-code-styling`

## 📝 Code Quality

- Production-level comments throughout
- Consistent naming conventions
- Proper error handling
- No console errors or warnings
- Follows React best practices

## 🚀 Future Ideas

- QR code history
- Batch generation
- Logo overlay support
- Custom fonts
- Analytics integration
- PWA support
- API endpoint

## 📄 SEO

- Optimized meta tags
- Open Graph support
- Twitter Card tags
- Mobile-friendly design
- Fast load times

---

**Built with React + Vite for the modern web** ⚡
