import { useState, useTransition } from 'react';

function SearchResults({ query }: { query: string }) {
  const items = Array.from({ length: 1000 }, (_, i) => `Item ${i + 1}`)
    .filter(item => item.toLowerCase().includes(query.toLowerCase()));

  return (
    <ul className="space-y-1 max-h-40 overflow-y-auto">
      {items.slice(0, 20).map(item => (
        <li key={item} className="text-sm px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded">
          {item}
        </li>
      ))}
      {items.length === 0 && (
        <li className="text-sm text-slate-400 px-2 py-1">Aucun résultat</li>
      )}
    </ul>
  );
}

export function UseTransitionDemo() {
  const [query, setQuery] = useState('');
  const [deferredQuery, setDeferredQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
    startTransition(() => {
      setDeferredQuery(e.target.value);
    });
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <input
          value={query}
          onChange={handleChange}
          placeholder="Rechercher dans 1000 items..."
          className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
        {isPending && (
          <span className="absolute right-3 top-3 text-xs text-blue-500 flex items-center gap-1">
            <span className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            Recherche...
          </span>
        )}
      </div>
      <div className={`transition-opacity duration-150 ${isPending ? 'opacity-50' : 'opacity-100'}`}>
        <p className="text-xs text-slate-500 mb-2">Résultats (non-urgent — ne bloque pas l'input)</p>
        <SearchResults query={deferredQuery} />
      </div>
    </div>
  );
}
