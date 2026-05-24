import { createContext, useContext, Suspense, useState } from 'react';

const ThemeContext = createContext<'light' | 'dark'>('light');

// In React 19: use(Context) can be called conditionally
// In React 18: useContext() — must always be called
function ThemedCard({ showTheme }: { showTheme: boolean }) {
  const contextTheme = useContext(ThemeContext);
  const theme = showTheme ? contextTheme : 'light';

  return (
    <div
      className={`px-4 py-3 rounded-lg text-sm font-medium border transition-colors ${
        theme === 'dark'
          ? 'bg-slate-800 text-slate-100 border-slate-700'
          : 'bg-slate-100 text-slate-800 border-slate-200'
      }`}
    >
      <span className="text-xs opacity-60 block mb-0.5">
        {showTheme ? 'use(ThemeContext) [conditionnel en React 19]' : 'valeur fixe "light"'}
      </span>
      Theme : <strong>{theme}</strong>
    </div>
  );
}

interface User {
  name: string;
  role: string;
  avatar: string;
}

// Simulates use(Promise) with Suspense in React 18 via a cache
const cache = new Map<string, User>();

function fetchUser(key: string): User {
  if (cache.has(key)) return cache.get(key)!;
  throw new Promise<void>(resolve =>
    setTimeout(() => {
      cache.set(key, { name: 'Yosra Houas', role: 'Frontend Lead', avatar: 'YH' });
      resolve();
    }, 800)
  );
}

function UserCard({ cacheKey }: { cacheKey: string }) {
  const user = fetchUser(cacheKey); // suspends if not cached
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg">
      <div className="w-8 h-8 rounded-full bg-blue-200 dark:bg-blue-800 flex items-center justify-center text-sm font-bold text-blue-700 dark:text-blue-300">
        {user.avatar}
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.name}</p>
        <p className="text-xs text-slate-500">{user.role}</p>
      </div>
    </div>
  );
}

export function UseHookDemo() {
  const [cacheKey, setCacheKey] = useState('user-1');

  function reload() {
    cache.clear();
    setCacheKey('user-' + Date.now());
  }

  return (
    <ThemeContext.Provider value="dark">
      <div className="space-y-4">
        <div>
          <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wide">
            use(Context) — lecture conditionnelle
          </p>
          <div className="space-y-2">
            <ThemedCard showTheme={true} />
            <ThemedCard showTheme={false} />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">
              use(Promise) — Suspense boundary
            </p>
            <button
              onClick={reload}
              className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400"
            >
              Recharger
            </button>
          </div>
          <Suspense
            key={cacheKey}
            fallback={
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse">
                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
                </div>
              </div>
            }
          >
            <UserCard cacheKey={cacheKey} />
          </Suspense>
        </div>
      </div>
    </ThemeContext.Provider>
  );
}
