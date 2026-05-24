import { useState, useTransition } from 'react';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

async function toggleTodoOnServer(_id: number): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 900));
  if (Math.random() < 0.25) throw new Error('Erreur réseau');
}

export function UseOptimisticDemo() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Apprendre React 19', done: false },
    { id: 2, text: 'Maîtriser useOptimistic', done: false },
    { id: 3, text: 'Déployer en production', done: false },
  ]);
  // Optimistic state — in React 19: useOptimistic(todos, reducer)
  const [optimisticTodos, setOptimisticTodos] = useState<Todo[]>(todos);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function applyToggle(state: Todo[], id: number): Todo[] {
    return state.map(t => (t.id === id ? { ...t, done: !t.done } : t));
  }

  async function handleToggle(id: number) {
    setError(null);
    const optimistic = applyToggle(todos, id);
    setOptimisticTodos(optimistic); // immediate optimistic update

    startTransition(async () => {
      try {
        await toggleTodoOnServer(id);
        setTodos(optimistic);
      } catch {
        setOptimisticTodos(todos); // rollback
        setError('Erreur réseau — rollback vers l\'état précédent');
      }
    });
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Cliquer pour basculer — 25% de chance d'erreur avec rollback automatique
      </p>
      <ul className="space-y-2">
        {optimisticTodos.map(todo => (
          <li
            key={todo.id}
            onClick={() => !isPending && handleToggle(todo.id)}
            className="flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer select-none border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
          >
            <span
              className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                todo.done
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-slate-300 dark:border-slate-600'
              }`}
            >
              {todo.done && (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </span>
            <span
              className={`text-sm transition-all ${
                todo.done
                  ? 'line-through text-slate-400'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {todo.text}
            </span>
          </li>
        ))}
      </ul>
      {isPending && (
        <p className="text-xs text-blue-500 text-center animate-pulse flex items-center justify-center gap-1.5">
          <span className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          Synchronisation avec le serveur...
        </p>
      )}
      {error && (
        <div className="px-3 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-xs text-red-600 dark:text-red-400">
          {error}
        </div>
      )}
    </div>
  );
}
