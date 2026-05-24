import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function DarkModeDemo() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={`rounded-xl p-5 transition-colors duration-300 border ${
        dark
          ? 'bg-slate-900 text-slate-100 border-slate-700'
          : 'bg-white text-slate-900 border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className={`font-semibold text-sm ${dark ? 'text-white' : 'text-slate-900'}`}>
          Aperçu Dark Mode
        </h3>
        <button
          onClick={() => setDark(d => !d)}
          className={`relative w-11 h-6 rounded-full transition-colors duration-300 flex items-center ${
            dark ? 'bg-blue-600' : 'bg-slate-300'
          }`}
          aria-label="Toggle dark mode"
        >
          <span
            className={`absolute left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 flex items-center justify-center ${
              dark ? 'translate-x-5' : 'translate-x-0'
            }`}
          >
            {dark ? (
              <Moon size={10} className="text-slate-700" />
            ) : (
              <Sun size={10} className="text-amber-500" />
            )}
          </span>
        </button>
      </div>

      <div className="space-y-3">
        <div className={`rounded-lg p-3 text-xs transition-colors ${dark ? 'bg-slate-800' : 'bg-slate-50'}`}>
          <p className={dark ? 'text-slate-300' : 'text-slate-600'}>
            Texte secondaire avec contraste adaptatif
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['bg-white dark:bg-slate-900', 'text-slate-900 dark:text-white', 'border-slate-200 dark:border-slate-700'].map(cls => (
            <div
              key={cls}
              className={`px-2 py-1.5 rounded text-xs font-mono text-center transition-colors ${
                dark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {cls.split(' ')[dark ? 1 : 0]}
            </div>
          ))}
        </div>

        <button
          className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
            dark
              ? 'bg-blue-600 hover:bg-blue-500 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          Bouton (identique en dark/light)
        </button>
      </div>
    </div>
  );
}
