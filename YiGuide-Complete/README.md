# YiGuide - I-Ching Wisdom App

An educational web application that teaches cultural philosophy through the ancient Chinese I-Ching (Book of Changes). Draw from hexagrams to receive practical guidance for study and daily life.

## ✨ Features

### Core Experience
- **Hexagram Drawing**: Random selection from I-Ching hexagrams with cultural explanations
- **Category-Based Wisdom**: Choose from Study, Life, Psychology, or Entrepreneurship focus areas
- **Smooth Animations**: Taiji spinner overlay and 3D card flip animations with Framer Motion
- **Yi Journal**: Save and manage your daily hexagram draws with localStorage

### Interactive Learning
- **Quiz Mode**: Complete open-ended or multiple-choice questions after each hexagram draw
- **Achievement System**: Unlock Taoist seals by completing various milestones
- **Explore Library**: Browse and search through all 64 hexagrams with flippable cards
- **Daily Quotes**: Rotating Taoist and I-Ching wisdom quotes

### Visual Design
- **Taoist Aesthetics**: Beautiful yin-yang gradient background with animated cloud decorations
- **Mobile-First Design**: Responsive interface optimized for all devices
- **Floating Animations**: Subtle cloud movements and smooth transitions
- **TypeScript Support**: Type-safe operations and data management

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download this project**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🎯 Usage

### Drawing Wisdom
1. **Select Category**: Choose your focus area (Study, Life, Psychology, or Business)
2. **Draw Hexagram**: Click "Draw a Hexagram" to receive guidance
3. **View Wisdom**: Watch the Taiji spinning animation, then click the card to flip and reveal wisdom
4. **Take Quiz**: Complete optional quiz challenges to deepen understanding
5. **Save to Journal**: Store meaningful draws in your personal Yi Journal

### Exploring & Achieving
6. **Browse Library**: Explore all 64 hexagrams in the comprehensive library
7. **Search Wisdom**: Find specific hexagrams by name, theme, or content
8. **Unlock Achievements**: Complete milestones to earn Taoist seals
9. **Track Progress**: Monitor your learning journey and statistics

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Home.jsx              # Main drawing interface
│   ├── Journal.jsx           # Journal viewing and management
│   ├── HexagramCard.jsx      # 3D flippable wisdom card
│   ├── DrawButton.jsx        # Hexagram drawing button
│   ├── TaijiSpinner.jsx      # Yin-yang loading animation
│   └── CloudDecoration.jsx   # Taoist cloud background elements
├── services/
│   └── journalService.ts     # localStorage journal management
├── lib/
│   └── hexagrams.ts          # TypeScript hexagram data loader
├── data/
│   └── hexagrams.json        # Complete I-Ching hexagram dataset
├── App.jsx                   # Main app with routing
├── main.jsx                  # React entry point
└── index.css                 # Tailwind styles with custom components
```

## 🎨 Design Features

- **Yin-Yang Background**: Subtle radial gradient from dark to light
- **Cloud Decorations**: Faint Taoist cloud SVGs in corners with low opacity
- **Scroll-like Cards**: Rounded borders with golden gradients and soft shadows
- **60fps Animations**: Smooth Framer Motion animations optimized for performance
- **Mobile-First**: Responsive design with `max-w-screen-sm` and generous padding

## 🔧 Technical Details

- **React 18** with hooks and functional components
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations and transitions
- **TypeScript** for type-safe data management
- **Vite** for fast development and building
- **localStorage** for persistent journal data

## 📱 Browser Support

- Modern browsers with ES2020 support
- Mobile Safari, Chrome, Firefox
- Responsive design for phones, tablets, and desktop

## 🔮 Customization

- **Add More Hexagrams**: Extend `src/data/hexagrams.json` with additional entries
- **Modify Styling**: Update Tailwind classes or `src/index.css` for custom themes
- **Enhance Animations**: Adjust Framer Motion configurations in components
- **Extend Journal**: Add features like search, export, or categories

## 📄 Cultural Note

This app is designed as an educational tool to introduce users to I-Ching philosophy and Chinese cultural wisdom. The interpretations focus on practical, modern applications while respecting traditional foundations.

## 🐛 Troubleshooting

**Development server won't start:**
- Ensure Node.js v16+ is installed
- Delete `node_modules` and run `npm install` again
- Check that port 5173 is available

**Build fails:**
- Run `npm run build` to see detailed error messages
- Ensure all TypeScript files are properly typed
- Check for missing dependencies

**Animations are choppy:**
- Enable hardware acceleration in your browser
- Close other resource-intensive applications
- Try a different browser for comparison

## 📦 Deployment

For production deployment:

1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Ensure your server serves `index.html` for all routes (SPA routing)

Popular deployment options:
- Vercel: `vercel --prod`
- Netlify: Drag and drop `dist` folder
- GitHub Pages: Use `gh-pages` package

---

**YiGuide** - Where ancient wisdom meets modern technology ☯️