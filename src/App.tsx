import { useState } from 'react';
import { THEMES } from './data.ts';
import ThemeSelector from './components/ThemeSelector.tsx';
import SlideDeckView from './components/SlideDeckView.tsx';
import SinglePageView from './components/SinglePageView.tsx';
import { Sparkles, Presentation, Globe, Wand2, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { generatePortfolioPDF } from './utils/pdfGenerator.ts';

export default function App() {
  const [currentTheme, setCurrentTheme] = useState(THEMES[0]); // Default to Emerald & Gold
  const [viewMode, setViewMode] = useState<'slide' | 'scroll'>('slide'); // Default to Presentation Deck

  return (
    <div className={`min-h-screen text-white select-none transition-all duration-700 ease-in-out ${currentTheme.background} relative overflow-x-hidden font-sans`}>
      
      {/* Decorative top grid lines representing the digital agency wizard aesthetic */}
      <div className="absolute inset-x-0 top-0 h-[400px] bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_30px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Primary Header Console */}
      <header className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 z-40">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-black/35 backdrop-blur-xl border border-white/5 p-4 sm:p-5 rounded-3xl shadow-2xl">
          
          {/* Brand Logo & Meta branding matching "Memoir" styling */}
          <div className="flex items-center gap-3 text-left">
            <div className={`p-2.5 rounded-2xl bg-gradient-to-tr from-amber-400 via-yellow-500 to-orange-400 text-black shadow-lg shadow-amber-500/20 flex items-center justify-center`}>
              <Wand2 className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-black tracking-widest font-sans uppercase text-white">Brand Builders</span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-white/10 text-amber-300 font-mono scale-90 select-none">LEGACY PITCH</span>
              </div>
              <p className="text-[10px] text-zinc-400 font-mono tracking-wider">Aksharam Solutions</p>
            </div>
          </div>

          {/* Theme custom preset colors selector */}
          <ThemeSelector
            currentTheme={currentTheme}
            onThemeSelect={(theme) => setCurrentTheme(theme)}
          />

          {/* Action Console: Mode Toggler and PDF Exporter */}
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
            
            <div className="flex bg-neutral-900 border border-white/10 p-1 rounded-2xl w-full sm:w-auto justify-center">
              <button
                onClick={() => setViewMode('slide')}
                className={`flex items-center justify-center gap-2 p-2 px-4 rounded-xl text-xs font-mono font-medium cursor-pointer transition-all ${
                  viewMode === 'slide'
                    ? 'bg-amber-400 text-black font-semibold shadow-md shadow-amber-500/10'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                }`}
              >
                <Presentation className="h-4 w-4" />
                <span>Interactive Slide Deck</span>
              </button>
              <button
                onClick={() => setViewMode('scroll')}
                className={`flex items-center justify-center gap-2 p-2 px-4 rounded-xl text-xs font-mono font-medium cursor-pointer transition-all ${
                  viewMode === 'scroll'
                    ? 'bg-amber-400 text-black font-semibold shadow-md shadow-amber-500/10'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                }`}
              >
                <Globe className="h-4 w-4" />
                <span>Website Portfolio</span>
              </button>
            </div>

            <button
              onClick={() => generatePortfolioPDF(currentTheme)}
              className="flex items-center justify-center gap-2 w-full sm:w-auto p-2.5 px-4 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 active:scale-95 text-black font-extrabold text-xs font-mono rounded-2xl shadow-lg shadow-amber-500/15 cursor-pointer transition-all duration-200"
              title="Download portfolio in high-resolution PDF document"
            >
              <Download className="h-4.5 w-4.5" />
              <span>Download PDF</span>
            </button>

          </div>

        </div>
      </header>

      {/* Main Container Stage wrapper */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 z-30">
        
        {/* Toggle Slide View vs Sticky Layout Website with animations */}
        {viewMode === 'slide' ? (
          <SlideDeckView currentTheme={currentTheme} />
        ) : (
          <SinglePageView currentTheme={currentTheme} />
        )}

      </main>

      {/* Global footer detail banner */}
      <footer className="w-full text-center py-6 border-t border-white/5 font-mono text-[9px] text-zinc-500 relative z-30 select-none">
        <div>© 2026 Aksharam Solutions. Crafted with Interactive Dynamic Theming.</div>
        <div className="mt-1 opacity-70">Port 3000 Ingress Routing • Client-Side Double-View Engine</div>
      </footer>

    </div>
  );
}
