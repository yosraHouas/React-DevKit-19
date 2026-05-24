import { Suspense, useState } from 'react';

function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="animate-pulse space-y-2">
      {Array.from({ length: lines }, (_, i) => (
        <div
          key={i}
          className="h-3.5 bg-slate-200 dark:bg-slate-700 rounded"
          style={{ width: `${60 + (i % 3) * 15}%` }}
        />
      ))}
    </div>
  );
}

interface StatsData {
  label: string;
  value: string;
  change: string;
  up: boolean;
}

// Suspense-compatible data fetching via throw Promise (React 18 pattern)
// In React 19 this becomes: const data = use(promise)
function createSuspenseResource<T>(promise: Promise<T>) {
  let status: 'pending' | 'success' | 'error' = 'pending';
  let result: T;
  let error: unknown;

  promise.then(
    data => { status = 'success'; result = data; },
    err => { status = 'error'; error = err; }
  );

  return {
    read(): T {
      if (status === 'pending') throw promise;
      if (status === 'error') throw error;
      return result;
    },
  };
}

function createStatsResource(key: number) {
  return createSuspenseResource(
    new Promise<StatsData[]>(resolve =>
      setTimeout(
        () =>
          resolve([
            { label: 'Commits', value: '1,247', change: '+12%', up: true },
            { label: 'Issues', value: '34', change: '-8%', up: false },
            { label: 'PRs ouvertes', value: '8', change: '+3', up: true },
          ]),
        600 + key * 0
      )
    )
  );
}

interface ActivityItem {
  user: string;
  action: string;
  time: string;
}

function createActivityResource(key: number) {
  return createSuspenseResource(
    new Promise<ActivityItem[]>(resolve =>
      setTimeout(
        () =>
          resolve([
            { user: 'Yosra', action: 'merged PR #142', time: '2m' },
            { user: 'Bob', action: 'opened Issue #89', time: '15m' },
            { user: 'Carol', action: 'reviewed PR #138', time: '1h' },
          ]),
        1200 + key * 0
      )
    )
  );
}

function StatsPanel({ resource }: { resource: ReturnType<typeof createStatsResource> }) {
  const stats = resource.read();
  return (
    <div className="grid grid-cols-3 gap-2">
      {stats.map(stat => (
        <div
          key={stat.label}
          className="text-center px-2 py-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-lg"
        >
          <div className="text-base font-bold text-blue-600 dark:text-blue-400">
            {stat.value}
          </div>
          <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
          <div className={`text-xs mt-0.5 font-medium ${stat.up ? 'text-green-500' : 'text-red-400'}`}>
            {stat.change}
          </div>
        </div>
      ))}
    </div>
  );
}

function ActivityFeed({ resource }: { resource: ReturnType<typeof createActivityResource> }) {
  const items = resource.read();
  return (
    <ul className="space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-2.5 text-xs">
          <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-600 dark:text-slate-400 flex-shrink-0">
            {item.user[0]}
          </div>
          <span className="text-slate-700 dark:text-slate-300">
            <strong>{item.user}</strong> {item.action}
          </span>
          <span className="ml-auto text-slate-400">{item.time}</span>
        </li>
      ))}
    </ul>
  );
}

export function SuspenseStreamingDemo() {
  const [key, setKey] = useState(0);
  const statsResource = createStatsResource(key);
  const activityResource = createActivityResource(key);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">Chaque Suspense se résout indépendamment</p>
        <button
          onClick={() => setKey(k => k + 1)}
          className="text-xs px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
        >
          Recharger
        </button>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-500 mb-1.5">Stats (600ms)</p>
        <Suspense key={`stats-${key}`} fallback={<Skeleton />}>
          <StatsPanel resource={statsResource} />
        </Suspense>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-500 mb-1.5">Activité (1200ms)</p>
        <Suspense key={`activity-${key}`} fallback={<Skeleton />}>
          <ActivityFeed resource={activityResource} />
        </Suspense>
      </div>
    </div>
  );
}