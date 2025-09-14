# YiGuide - Setup Guide

## Prerequisites

You need Node.js installed on your system to run this project.

### Install Node.js

1. **Windows**: Download from [nodejs.org](https://nodejs.org/) and run the installer
2. **macOS**: Use Homebrew: `brew install node` or download from nodejs.org
3. **Linux**: Use your package manager: `sudo apt install nodejs npm` (Ubuntu/Debian)

Verify installation:
```bash
node --version
npm --version
```

## Quick Start

1. **Extract the project files** to a folder on your computer

2. **Open terminal/command prompt** in the project folder

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and go to: `http://localhost:5174`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Project Structure

```
yiguide/
├── src/
│   ├── components/          # React components
│   │   ├── Home.jsx        # Main page with hexagram drawing
│   │   ├── Journal.jsx     # Journal page with saved entries
│   │   ├── HexagramCard.jsx # Flippable wisdom card
│   │   ├── TaijiSpinner.jsx # Loading animation
│   │   └── CloudDecoration.jsx # Background decorations
│   ├── data/
│   │   └── hexagrams.json  # I-Ching hexagram database
│   ├── lib/
│   │   └── hexagrams.ts    # Hexagram utilities and types
│   ├── services/
│   │   └── journalService.ts # localStorage journal management
│   └── index.css           # Tailwind styles and custom CSS
├── package.json            # Dependencies and scripts
├── vite.config.js         # Vite configuration
└── tailwind.config.js     # Tailwind CSS configuration
```

## Features

- **Hexagram Drawing**: Random I-Ching hexagram selection with cultural wisdom
- **Flip Card Animation**: Smooth 3D card flip revealing detailed guidance
- **Journal System**: Save and manage your hexagram draws with localStorage
- **Advice Types**: Choose between Study, Life, or Both types of guidance
- **Responsive Design**: Mobile-first design that works on all devices
- **Taoist Aesthetics**: Beautiful yin-yang inspired visual design

## Troubleshooting

### Port Already in Use
If port 5174 is busy, the app will automatically use the next available port.

### Dependencies Issues
If you encounter dependency issues:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Issues
Make sure you have the latest Node.js version (18+ recommended).

## Browser Compatibility

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+

## Development

The project uses:
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **TypeScript** - Type safety for services

## Deployment

To deploy to production:

1. Build the project:
   ```bash
   npm run build
   ```

2. The `dist/` folder contains the production files

3. Deploy the `dist/` folder to any static hosting service:
   - Netlify
   - Vercel
   - GitHub Pages
   - Any web server

## Support

If you encounter any issues:
1. Check that Node.js is properly installed
2. Ensure all dependencies are installed (`npm install`)
3. Try clearing the browser cache
4. Check the browser console for error messages

Enjoy exploring the wisdom of the I-Ching with YiGuide! 🌟