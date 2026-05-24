import { Moon, Sun, Atom, Menu, X } from 'lucide-react';

interface HeaderProps {
  dark: boolean;
  onToggleDark: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function Header({ dark, onToggleDark, sidebarOpen, onToggleSidebar }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 h-14 flex items-center px-4 gap-4 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <button
        onClick={onToggleSidebar}
        className="lg:hidden p-1.5 rounded-md text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <Atom size={15} className="text-white" />
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="font-bold text-slate-900 dark:text-white text-sm">React 19</span>
          <span className="text-slate-400 dark:text-slate-500 text-sm font-light">DevKit</span>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-1 ml-4">
        {[
          { label: 'React 19.2.6', color: 'text-blue-600 dark:text-blue-400' },
          { label: 'TypeScript 6', color: 'text-sky-600 dark:text-sky-400' },
          { label: 'Tailwind 4.3', color: 'text-cyan-600 dark:text-cyan-400' },
        ].map(({ label, color }) => (
          <span
            key={label}
            className={`text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-medium ${color}`}
          >
            {label}
          </span>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <a
          href="https://react.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          Docs React
          <svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor">
            <path d="M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z" />
          </svg>
        </a>

        <button
          onClick={onToggleDark}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label={dark ? 'Mode clair' : 'Mode sombre'}
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
