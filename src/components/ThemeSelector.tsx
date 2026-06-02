import { Theme } from '../types.ts';
import { THEMES } from '../data.ts';
import { Palette, Check } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: Theme;
  onThemeSelect: (theme: Theme) => void;
}

export default function ThemeSelector({ currentTheme, onThemeSelect }: ThemeSelectorProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-neutral-900/80 backdrop-blur-md p-3 px-4 rounded-2xl border border-white/10 shadow-lg">
      <div className="flex items-center gap-2 text-zinc-300">
        <Palette className="h-4 w-4 text-amber-400" />
        <span className="text-xs font-mono font-medium whitespace-nowrap">Active Theme:</span>
      </div>
      
      <div className="flex flex-wrap items-center gap-2">
        {THEMES.map((theme) => {
          const isActive = theme.id === currentTheme.id;
          
          // Small helper to get color indicator
          const getThemeBadgeColors = (id: string) => {
            switch (id) {
              case 'emerald-gold':
                return ['bg-[#122e1e]', 'bg-amber-400'];
              case 'cosmic-neon':
                return ['bg-[#121c43]', 'bg-pink-500'];
              case 'sunset-mirage':
                return ['bg-[#321323]', 'bg-orange-500'];
              case 'minimal-slate':
                return ['bg-[#1c1e22]', 'bg-zinc-100'];
              default:
                return ['bg-zinc-800', 'bg-zinc-400'];
            }
          };

          const [bgCol, accentCol] = getThemeBadgeColors(theme.id);
          
          return (
            <button
              key={theme.id}
              onClick={() => onThemeSelect(theme)}
              className={`group relative flex items-center gap-1.5 p-1 px-3.5 rounded-lg text-xs font-medium cursor-pointer transition-all duration-300 ${
                isActive 
                  ? 'bg-white/10 text-white border border-white/20' 
                  : 'bg-transparent text-zinc-400 hover:text-zinc-200 border border-transparent hover:bg-white/5'
              }`}
              title={theme.description}
            >
              {/* Colored circles indicating theme palette */}
              <div className="flex items-center -space-x-1.5">
                <div className={`w-3.5 h-3.5 rounded-full border border-white/10 ${bgCol}`} />
                <div className={`w-2.5 h-2.5 rounded-full ${accentCol}`} />
              </div>
              
              <span className="ml-1 select-none">{theme.name}</span>
              
              {isActive && (
                <Check className="h-3 w-3 text-emerald-400 ml-0.5" strokeWidth={3} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
