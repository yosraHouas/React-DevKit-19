import { Component, useState } from 'react';

interface BoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<
  { children: React.ReactNode },
  BoundaryState
> {
  state: BoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <div className="flex items-start gap-2">
            <span className="text-red-500 text-lg flex-shrink-0">⚠</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-red-700 dark:text-red-400">
                Erreur interceptée par ErrorBoundary
              </p>
              <p className="text-xs text-red-500 mt-1 font-mono truncate">
                {this.state.error?.message}
              </p>
              <button
                onClick={() => this.setState({ hasError: false, error: null })}
                className="mt-2 text-xs text-red-600 dark:text-red-400 hover:text-red-800 underline"
              >
                Réessayer
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function BuggyComponent({ shouldCrash }: { shouldCrash: boolean }) {
  if (shouldCrash) {
    throw new Error('Composant planté volontairement !');
  }
  return (
    <div className="px-4 py-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-sm text-green-700 dark:text-green-400 flex items-center gap-2">
      <span>✓</span>
      Composant rendu sans erreur
    </div>
  );
}

export function ErrorBoundariesDemo() {
  const [crash, setCrash] = useState(false);

  return (
    <div className="space-y-4">
      <div className="px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-xs text-slate-500">
        Les Error Boundaries capturent les erreurs de rendu React — pas les erreurs async.
      </div>
      <button
        onClick={() => setCrash(c => !c)}
        className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors ${
          crash
            ? 'bg-green-600 hover:bg-green-700 text-white'
            : 'bg-red-600 hover:bg-red-700 text-white'
        }`}
      >
        {crash ? 'Réparer le composant' : 'Déclencher une erreur'}
      </button>
      <ErrorBoundary>
        <BuggyComponent shouldCrash={crash} />
      </ErrorBoundary>
    </div>
  );
}
