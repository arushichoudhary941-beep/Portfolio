import { useState, useRef, useEffect } from 'react';
import { Type, Check } from 'lucide-react';
import { useTheme, FontStyle } from '../context/ThemeContext';

const FONT_OPTIONS: { id: FontStyle; name: string; tag: string }[] = [
  { id: 'outfit', name: 'Outfit', tag: 'Modern Tech' },
  { id: 'space-grotesk', name: 'Space Grotesk', tag: 'Cyber Code' },
  { id: 'sora', name: 'Sora', tag: 'Geometric Pro' },
  { id: 'inter', name: 'Inter', tag: 'Minimalist' },
];

interface FontSwitcherProps {
  id?: string;
  isMobile?: boolean;
}

export default function FontSwitcher({ id = 'font-switcher', isMobile = false }: FontSwitcherProps) {
  const { fontStyle, setFontStyle } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const currentFont = FONT_OPTIONS.find((f) => f.id === fontStyle) || FONT_OPTIONS[0];

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 rounded-xl border transition-all cursor-pointer shadow-sm ${
          isMobile
            ? 'p-2.5 bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300'
            : 'px-3 py-2 text-sm font-mono bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900/80 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-white/[0.08] dark:hover:border-white/20'
        }`}
        title={`Change font style (Current: ${currentFont.name})`}
        aria-label="Change font style"
      >
        <Type className="w-4 h-4 text-indigo-500" />
        {!isMobile && (
          <span className="hidden lg:inline text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            {currentFont.name}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3.5 py-1.5 border-b border-zinc-100 dark:border-white/[0.06] mb-1">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">Typography Preset</span>
          </div>
          {FONT_OPTIONS.map((font) => {
            const isSelected = fontStyle === font.id;
            return (
              <button
                key={font.id}
                type="button"
                onClick={() => {
                  setFontStyle(font.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 text-sm flex items-center justify-between transition-colors ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <div>
                  <div className="font-heading font-bold text-sm">{font.name}</div>
                  <div className="text-xs font-mono text-zinc-500">{font.tag}</div>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
