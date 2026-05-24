export function ThemeDirectiveDemo() {
  const tokens = [
    {
      category: 'Couleurs (oklch)',
      items: [
        { name: '--color-brand-50', value: 'oklch(97% 0.02 240)', preview: 'bg-blue-50' },
        { name: '--color-brand-500', value: 'oklch(55% 0.18 240)', preview: 'bg-blue-500' },
        { name: '--color-brand-900', value: 'oklch(25% 0.10 240)', preview: 'bg-blue-900' },
      ],
    },
    {
      category: 'Espacement',
      items: [
        { name: '--spacing-18', value: '4.5rem', preview: null },
        { name: '--spacing-88', value: '22rem', preview: null },
      ],
    },
    {
      category: 'Rayons',
      items: [
        { name: '--radius-card', value: '0.75rem', preview: null },
        { name: '--radius-pill', value: '9999px', preview: null },
      ],
    },
  ];

  return (
    <div className="space-y-5 text-sm">
      {tokens.map(group => (
        <div key={group.category}>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
            {group.category}
          </h4>
          <div className="space-y-1.5">
            {group.items.map(token => (
              <div
                key={token.name}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                {token.preview && (
                  <div className={`w-6 h-6 rounded shrink-0 ${token.preview}`} />
                )}
                <code className="text-xs text-blue-600 dark:text-blue-400 font-mono">
                  {token.name}
                </code>
                <span className="ml-auto text-xs text-slate-500 font-mono">{token.value}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="px-3 py-3 bg-slate-900 dark:bg-slate-950 rounded-lg text-xs font-mono text-green-400">
        <p className="text-slate-500 mb-1">/* globals.css — Tailwind 4 */</p>
        <p>{'@import "tailwindcss";'}</p>
        <p className="mt-1 text-yellow-400">{'@theme {'}</p>
        <p className="ml-4">{'--color-brand-500: oklch(55% 0.18 240);'}</p>
        <p className="ml-4">{'--spacing-18: 4.5rem;'}</p>
        <p>{'}'}</p>
      </div>
    </div>
  );
}
