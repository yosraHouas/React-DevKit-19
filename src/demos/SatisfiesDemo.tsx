type ColorKey = 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
type ColorConfig = Record<ColorKey, string>;

const colors = {
  primary: '#3B82F6',
  secondary: '#6B7280',
  danger: '#EF4444',
  success: '#22C55E',
  warning: '#F59E0B',
} satisfies ColorConfig;

type RouteConfig = Record<string, { path: string; public: boolean }>;

const routes = {
  home: { path: '/', public: true },
  dashboard: { path: '/app', public: false },
  login: { path: '/login', public: true },
  profile: { path: '/app/profile', public: false },
} satisfies RouteConfig;

export function SatisfiesDemo() {
  return (
    <div className="space-y-5 text-sm">
      <div>
        <h4 className="font-semibold text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
          Palette de couleurs (satisfies ColorConfig)
        </h4>
        <div className="flex flex-wrap gap-2">
          {(Object.entries(colors) as [ColorKey, string][]).map(([key, hex]) => (
            <div
              key={key}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <span
                className="w-4 h-4 rounded-full flex-shrink-0 border border-black/10"
                style={{ backgroundColor: hex }}
              />
              <span className="text-slate-600 dark:text-slate-400 capitalize">{key}</span>
              <code className="text-xs text-slate-400 font-mono">{hex}</code>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
          Routes typées (satisfies RouteConfig)
        </h4>
        <div className="space-y-1.5">
          {(Object.entries(routes) as [string, { path: string; public: boolean }][]).map(
            ([name, config]) => (
              <div
                key={name}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800"
              >
                <code className="text-blue-600 dark:text-blue-400 font-mono text-xs w-28 truncate">
                  {config.path}
                </code>
                <span className="text-slate-500 capitalize text-xs">{name}</span>
                <span
                  className={`ml-auto px-2 py-0.5 rounded-full text-xs font-medium ${
                    config.public
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                  }`}
                >
                  {config.public ? 'Public' : 'Auth requis'}
                </span>
              </div>
            )
          )}
        </div>
      </div>
      <div className="px-3 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900">
        <p className="text-xs text-blue-700 dark:text-blue-400">
          <strong>Key insight :</strong> routes.home.path est typé comme <code>string</code> (précis), pas comme <code>RouteConfig[string]['path']</code> (widened).
        </p>
      </div>
    </div>
  );
}
