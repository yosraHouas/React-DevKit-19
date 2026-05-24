import type { Module } from '../types';

export const modules: Module[] = [
  {
    id: 'foundations',
    title: 'Fondations React 19',
    description: 'Nouveaux hooks et paradigmes de React 19',
    category: 'foundations',
    icon: 'Atom',
    lessons: [
      {
        id: 'use-transition',
        title: 'useTransition',
        description:
          'Marquer des mises à jour d\'état comme non-urgentes pour garder l\'UI réactive pendant des opérations lourdes.',
        notes: [
          'useTransition retourne [isPending, startTransition]',
          'Les mises à jour dans startTransition sont interruptibles',
          'React 19 : les Server Actions peuvent être wrappées dans startTransition',
          'isPending permet d\'afficher un état de chargement contextuel',
        ],
        code: `import { useState, useTransition } from 'react';

function SearchResults({ query }: { query: string }) {
  // Simule un rendu lourd
  const items = Array.from({ length: 1000 }, (_, i) => (
    \`Item \${i}\`
  )).filter(item => item.includes(query));

  return (
    <ul className="space-y-1 max-h-40 overflow-y-auto">
      {items.slice(0, 20).map(item => (
        <li key={item} className="text-sm px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded">
          {item}
        </li>
      ))}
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
          placeholder="Rechercher..."
          className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {isPending && (
          <span className="absolute right-3 top-2.5 text-xs text-blue-500 animate-pulse">
            Recherche...
          </span>
        )}
      </div>
      <div className={isPending ? 'opacity-60 transition-opacity' : 'opacity-100 transition-opacity'}>
        <SearchResults query={deferredQuery} />
      </div>
    </div>
  );
}`,
        before: `// React 18 — bloquant, freeze de l'UI
function handleChange(e) {
  setQuery(e.target.value);
  setDeferredQuery(e.target.value); // bloque le rendu
}`,
      },
      {
        id: 'use-optimistic',
        title: 'useOptimistic',
        description:
          'Mettre à jour l\'UI immédiatement avant confirmation serveur, avec rollback automatique en cas d\'erreur.',
        notes: [
          'Nouveau hook natif React 19 — plus besoin de bibliothèques tierces',
          'L\'état optimiste est automatiquement rollback si l\'action échoue',
          'Idéal pour les listes de todos, likes, favoris',
          'Se combine parfaitement avec les Server Actions',
        ],
        code: `import { useState, useOptimistic, useTransition } from 'react';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

async function toggleTodoOnServer(id: number): Promise<void> {
  // Simule une latence réseau
  await new Promise(resolve => setTimeout(resolve, 800));
  if (Math.random() < 0.2) throw new Error('Erreur réseau');
}

export function UseOptimisticDemo() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Apprendre React 19', done: false },
    { id: 2, text: 'Maîtriser useOptimistic', done: false },
    { id: 3, text: 'Déployer en production', done: false },
  ]);

  const [optimisticTodos, updateOptimistic] = useOptimistic(
    todos,
    (state, id: number) =>
      state.map(t => t.id === id ? { ...t, done: !t.done } : t)
  );

  const [isPending, startTransition] = useTransition();

  async function handleToggle(id: number) {
    startTransition(async () => {
      updateOptimistic(id);
      try {
        await toggleTodoOnServer(id);
        setTodos(prev =>
          prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
        );
      } catch {
        // rollback automatique — useOptimistic revient à \`todos\`
      }
    });
  }

  return (
    <ul className="space-y-2">
      {optimisticTodos.map(todo => (
        <li
          key={todo.id}
          onClick={() => handleToggle(todo.id)}
          className="flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer select-none
            border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50
            transition-colors"
        >
          <span className={\`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors \${
            todo.done
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-slate-300 dark:border-slate-600'
          }\`}>
            {todo.done && '✓'}
          </span>
          <span className={\`text-sm \${todo.done ? 'line-through text-slate-400' : ''}\`}>
            {todo.text}
          </span>
        </li>
      ))}
      {isPending && (
        <p className="text-xs text-slate-500 text-center">Synchronisation...</p>
      )}
    </ul>
  );
}`,
      },
      {
        id: 'use-action-state',
        title: 'useActionState',
        description:
          'Gérer l\'état d\'une action de formulaire (pending, résultat, erreur) avec un seul hook.',
        notes: [
          'Anciennement useFormState — renommé en React 19',
          'Retourne [state, dispatch, isPending]',
          'Compatible avec les Server Actions et les actions client',
          'Remplace le pattern useState + useTransition pour les formulaires',
        ],
        code: `import { useActionState } from 'react';

interface FormState {
  message: string;
  success: boolean;
  errors?: { email?: string; name?: string };
}

async function submitForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  await new Promise(resolve => setTimeout(resolve, 1000));

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;

  const errors: FormState['errors'] = {};
  if (!name || name.length < 2) errors.name = 'Nom trop court';
  if (!email?.includes('@')) errors.email = 'Email invalide';

  if (Object.keys(errors).length > 0) {
    return { message: '', success: false, errors };
  }

  return {
    message: \`Bienvenue, \${name} ! Email: \${email}\`,
    success: true,
  };
}

export function UseActionStateDemo() {
  const [state, action, isPending] = useActionState(submitForm, {
    message: '',
    success: false,
  });

  return (
    <form action={action} className="space-y-4">
      <div>
        <input
          name="name"
          placeholder="Votre nom"
          className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-800
            border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {state.errors?.name && (
          <p className="mt-1 text-xs text-red-500">{state.errors.name}</p>
        )}
      </div>
      <div>
        <input
          name="email"
          type="email"
          placeholder="votre@email.com"
          className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-800
            border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {state.errors?.email && (
          <p className="mt-1 text-xs text-red-500">{state.errors.email}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400
          text-white rounded-lg font-medium transition-colors"
      >
        {isPending ? 'Envoi...' : 'Soumettre'}
      </button>
      {state.success && (
        <div className="px-4 py-3 bg-green-50 dark:bg-green-900/20 border border-green-200
          dark:border-green-800 rounded-lg text-sm text-green-700 dark:text-green-400">
          {state.message}
        </div>
      )}
    </form>
  );
}`,
      },
      {
        id: 'use-form-status',
        title: 'useFormStatus',
        description:
          'Lire l\'état du formulaire parent depuis un composant enfant, sans prop drilling.',
        notes: [
          'useFormStatus() doit être appelé dans un composant enfant du <form>',
          'Retourne { pending, data, method, action }',
          'Parfait pour les boutons de submit réutilisables',
          'Fonctionne avec les Server Actions et les actions client',
        ],
        code: `import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';

// Composant bouton réutilisable — accède à l'état du form parent
function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex items-center gap-2 px-5 py-2.5 bg-blue-600
        hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg
        font-medium transition-colors text-sm"
    >
      {pending && (
        <span className="w-4 h-4 border-2 border-white border-t-transparent
          rounded-full animate-spin" />
      )}
      {pending ? 'En cours...' : label}
    </button>
  );
}

async function createUser(prev: string, data: FormData): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return \`Utilisateur "\${data.get('username')}" créé !\`;
}

export function UseFormStatusDemo() {
  const [result, action] = useActionState(createUser, '');

  return (
    <form action={action} className="space-y-4">
      <input
        name="username"
        placeholder="Nom d'utilisateur"
        defaultValue="JohnDoe"
        className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-800
          border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <SubmitButton label="Créer l'utilisateur" />
      {result && (
        <p className="text-sm text-green-600 dark:text-green-400">{result}</p>
      )}
    </form>
  );
}`,
      },
    ],
  },
  {
    id: 'state-data',
    title: 'État & Data Fetching',
    description: 'Context, Suspense, et patterns de données asynchrones',
    category: 'state-data',
    icon: 'Database',
    lessons: [
      {
        id: 'use-hook',
        title: 'hook use()',
        description:
          'Le nouveau hook use() permet de lire des Promises et du Context conditionnellement, dans des boucles et des conditions.',
        notes: [
          'use() peut être appelé conditionnellement — contrairement aux autres hooks',
          'use(Context) remplace useContext() et supporte les conditions',
          'use(Promise) suspendit le composant jusqu\'à la résolution',
          'Fonctionne avec Suspense pour le streaming',
        ],
        code: `import { use, createContext, Suspense } from 'react';

// Context avec use() — peut être appelé conditionnellement
const ThemeContext = createContext<'light' | 'dark'>('light');

function ThemedCard({ showTheme }: { showTheme: boolean }) {
  // use() peut être dans une condition — impossible avec useContext !
  const theme = showTheme ? use(ThemeContext) : 'light';

  return (
    <div className={\`px-4 py-3 rounded-lg text-sm font-medium \${
      theme === 'dark'
        ? 'bg-slate-800 text-slate-100'
        : 'bg-slate-100 text-slate-800'
    }\`}>
      Theme actif : <strong>{theme}</strong>
    </div>
  );
}

// use() avec Promise — Suspense requis
function UserCard({ userPromise }: { userPromise: Promise<{ name: string; role: string }> }) {
  const user = use(userPromise); // suspendit jusqu'à résolution
  return (
    <div className="px-4 py-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm">
      <p className="font-semibold">{user.name}</p>
      <p className="text-slate-500">{user.role}</p>
    </div>
  );
}

const fakeUser = new Promise<{ name: string; role: string }>(resolve =>
  setTimeout(() => resolve({ name: 'Yosra Houas', role: 'Frontend Lead' }), 800)
);

export function UseHookDemo() {
  return (
    <ThemeContext.Provider value="dark">
      <div className="space-y-4">
        <ThemedCard showTheme={true} />
        <ThemedCard showTheme={false} />
        <Suspense fallback={
          <div className="px-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm animate-pulse">
            Chargement utilisateur...
          </div>
        }>
          <UserCard userPromise={fakeUser} />
        </Suspense>
      </div>
    </ThemeContext.Provider>
  );
}`,
      },
      {
        id: 'suspense-streaming',
        title: 'Suspense & Streaming',
        description:
          'Chargement asynchrone progressif avec Suspense, fallback, et composition de Suspense boundaries.',
        notes: [
          'Plusieurs Suspense boundaries permettent un chargement progressif',
          'React 19 améliore le SSR streaming avec Suspense',
          'Éviter les waterfalls en parallélisant les fetches',
          'SuspenseList (expérimental) pour orchestrer l\'ordre d\'apparition',
        ],
        code: `import { Suspense, useState } from 'react';

function Skeleton() {
  return (
    <div className="animate-pulse space-y-2">
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
    </div>
  );
}

function useFakeData<T>(data: T, delay: number): T {
  // En vrai : use(fetchData()) avec React 19
  // Ici : simulation avec une Promise suspendue
  const promise = new Promise<T>(resolve => setTimeout(() => resolve(data), delay));
  throw promise; // Suspend le composant (pattern pré-use())
}

// Chaque bloc suspendit indépendamment
function Stats() {
  useFakeData(null, 600);
  return (
    <div className="grid grid-cols-3 gap-3">
      {[
        { label: 'Commits', value: '1,247' },
        { label: 'Issues', value: '34' },
        { label: 'PRs', value: '8' },
      ].map(stat => (
        <div key={stat.label} className="text-center px-3 py-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
          <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{stat.value}</div>
          <div className="text-xs text-slate-500">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}

export function SuspenseStreamingDemo() {
  const [key, setKey] = useState(0);

  return (
    <div className="space-y-4">
      <button
        onClick={() => setKey(k => k + 1)}
        className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
      >
        Recharger
      </button>
      <Suspense key={key} fallback={<Skeleton />}>
        <Stats />
      </Suspense>
    </div>
  );
}`,
      },
    ],
  },
  {
    id: 'typescript',
    title: 'Patterns TypeScript 6',
    description: 'Generics, Discriminated Unions, satisfies, Template Literals',
    category: 'typescript',
    icon: 'Code2',
    lessons: [
      {
        id: 'generics-jsx',
        title: 'Generics avec JSX',
        description:
          'Créer des composants fortement typés avec des generics TypeScript pour des tables, selects et listes réutilisables.',
        notes: [
          'La syntaxe <T,> (virgule) est requise dans les fichiers .tsx pour désambiguïser du JSX',
          'keyExtractor évite les problèmes de key avec des types génériques',
          'Les generics permettent une autocomplétion parfaite dans l\'IDE',
          'Combiner avec extends pour contraindre les types acceptés',
        ],
        code: `import { useState } from 'react';

// Table générique — fonctionne avec n'importe quel type
interface Column<T> {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

function Table<T extends Record<string, unknown>>({
  data,
  columns,
  keyExtractor,
}: {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (row: T) => string;
}) {
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="border-b border-slate-200 dark:border-slate-700">
          {columns.map(col => (
            <th key={String(col.key)} className="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-400">
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map(row => (
          <tr key={keyExtractor(row)} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
            {columns.map(col => (
              <td key={String(col.key)} className="px-3 py-2 text-slate-700 dark:text-slate-300">
                {col.render
                  ? col.render(row[col.key], row)
                  : String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Usage fortement typé — TypeScript valide que 'name' et 'role' existent
interface User { id: number; name: string; role: string; active: boolean }

const users: User[] = [
  { id: 1, name: 'Yosra', role: 'Admin', active: true },
  { id: 2, name: 'Bob', role: 'Editor', active: false },
  { id: 3, name: 'Carol', role: 'Viewer', active: true },
];

const columns: Column<User>[] = [
  { key: 'name', header: 'Nom' },
  { key: 'role', header: 'Rôle' },
  {
    key: 'active',
    header: 'Statut',
    render: value => (
      <span className={\`px-2 py-0.5 rounded-full text-xs font-medium \${
        value ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
      }\`}>
        {value ? 'Actif' : 'Inactif'}
      </span>
    ),
  },
];

export function GenericsDemo() {
  return (
    <div className="overflow-x-auto">
      <Table data={users} columns={columns} keyExtractor={u => String(u.id)} />
    </div>
  );
}`,
      },
      {
        id: 'discriminated-unions',
        title: 'Discriminated Unions',
        description:
          'Props sûres avec des unions discriminées : TypeScript garantit que les combinaisons invalides de props sont impossibles.',
        notes: [
          'Le type littéral commun (kind, type, variant) est le discriminant',
          'TypeScript réduit automatiquement le type dans les branches if/switch',
          'Évite les bugs "loading et data tous les deux undefined"',
          'Bien meilleur qu\'une longue liste de props optionnelles',
        ],
        code: `type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

// Union discriminée pour les props d'un bouton
type ButtonProps =
  | { variant: 'primary'; onClick: () => void; label: string }
  | { variant: 'danger'; onClick: () => void; label: string; confirm?: string }
  | { variant: 'link'; href: string; label: string };

function SmartButton(props: ButtonProps) {
  const baseClass = "px-4 py-2 rounded-lg text-sm font-medium transition-colors";

  // TypeScript sait exactement quels champs sont dispo dans chaque branche
  if (props.variant === 'link') {
    return (
      <a href={props.href} className={\`\${baseClass} text-blue-600 hover:text-blue-800 hover:underline\`}>
        {props.label} →
      </a>
    );
  }

  if (props.variant === 'danger') {
    const handleClick = () => {
      if (!props.confirm || window.confirm(props.confirm)) {
        props.onClick();
      }
    };
    return (
      <button onClick={handleClick} className={\`\${baseClass} bg-red-600 hover:bg-red-700 text-white\`}>
        {props.label}
      </button>
    );
  }

  return (
    <button onClick={props.onClick} className={\`\${baseClass} bg-blue-600 hover:bg-blue-700 text-white\`}>
      {props.label}
    </button>
  );
}

// Rendu d'état async typé
function AsyncDisplay<T extends { title: string }>({ state }: { state: AsyncState<T> }) {
  switch (state.status) {
    case 'idle': return <p className="text-slate-400 text-sm">En attente...</p>;
    case 'loading': return <p className="text-blue-500 text-sm animate-pulse">Chargement...</p>;
    case 'error': return <p className="text-red-500 text-sm">Erreur : {state.message}</p>;
    case 'success': return <p className="text-green-600 text-sm font-medium">{state.data.title}</p>;
  }
}

export function DiscriminatedUnionsDemo() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <SmartButton variant="primary" onClick={() => alert('Primary!')} label="Primary" />
        <SmartButton variant="danger" onClick={() => alert('Deleted!')} label="Supprimer" confirm="Confirmer ?" />
        <SmartButton variant="link" href="#" label="En savoir plus" />
      </div>
      <div className="space-y-2">
        <AsyncDisplay state={{ status: 'idle' }} />
        <AsyncDisplay state={{ status: 'loading' }} />
        <AsyncDisplay state={{ status: 'success', data: { title: 'Données chargées !' } }} />
        <AsyncDisplay state={{ status: 'error', message: 'Réseau indisponible' }} />
      </div>
    </div>
  );
}`,
      },
      {
        id: 'satisfies-operator',
        title: 'Opérateur satisfies',
        description:
          'Valider un type sans perdre la précision des types inférés — la meilleure des deux approches.',
        notes: [
          'satisfies valide sans widening — TypeScript garde le type littéral précis',
          'Idéal pour les configs, palettes de couleurs, routes',
          'Combiné avec as const, on obtient des types immuables et précis',
          'Disponible depuis TypeScript 4.9, très utilisé avec les design tokens',
        ],
        code: `// Sans satisfies : TypeScript élargit le type
const colorsWide = {
  primary: '#3B82F6',
  danger: '#EF4444',
} as const;
// Type : { readonly primary: "#3B82F6"; readonly danger: "#EF4444" }

type ColorKey = 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
type ColorConfig = Record<ColorKey, string>;

// Avec satisfies : validation + types précis conservés
const colors = {
  primary: '#3B82F6',
  secondary: '#6B7280',
  danger: '#EF4444',
  success: '#22C55E',
  warning: '#F59E0B',
} satisfies ColorConfig;
// TypeScript lève une erreur si une clé manque ou est invalide
// Mais colors.primary est encore de type string (pas ColorConfig)

// Route config typée avec satisfies
type RouteConfig = Record<string, { path: string; public: boolean }>;

const routes = {
  home: { path: '/', public: true },
  dashboard: { path: '/app', public: false },
  login: { path: '/login', public: true },
} satisfies RouteConfig;

// TypeScript sait que routes.home existe (pas juste routes[string])
const homePath: string = routes.home.path;

export function SatisfiesDemo() {
  return (
    <div className="space-y-4 text-sm">
      <div>
        <h4 className="font-semibold mb-2 text-slate-700 dark:text-slate-300">Palette de couleurs</h4>
        <div className="flex flex-wrap gap-2">
          {(Object.entries(colors) as [ColorKey, string][]).map(([key, hex]) => (
            <div key={key} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <span className="w-4 h-4 rounded-full flex-shrink-0 border" style={{ backgroundColor: hex }} />
              <span className="text-slate-600 dark:text-slate-400">{key}</span>
              <code className="text-xs text-slate-400">{hex}</code>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold mb-2 text-slate-700 dark:text-slate-300">Routes typées</h4>
        <div className="space-y-1">
          {(Object.entries(routes) as [string, { path: string; public: boolean }][]).map(([name, config]) => (
            <div key={name} className="flex items-center gap-3 px-3 py-1.5 rounded bg-slate-50 dark:bg-slate-800">
              <code className="text-blue-600 dark:text-blue-400 w-20">{config.path}</code>
              <span className="text-slate-500 capitalize">{name}</span>
              <span className={\`ml-auto px-2 py-0.5 rounded-full text-xs \${
                config.public ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
              }\`}>
                {config.public ? 'Public' : 'Auth'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`,
      },
      {
        id: 'template-literal-types',
        title: 'Template Literal Types',
        description:
          'Générer des types dynamiques à partir de chaînes de caractères pour des variants et des classes typées.',
        notes: [
          'Permettent de générer des dizaines de types à partir d\'unions de base',
          'Parfaits pour les design systems : "text-sm", "bg-primary-500"',
          'Se combinent avec Extract, Exclude et Conditional Types',
          'Évitent les typos dans les props de variantes',
        ],
        code: `type Size = 'sm' | 'md' | 'lg';
type Color = 'blue' | 'green' | 'red' | 'slate';
type Shade = '100' | '500' | '900';

// Types générés automatiquement
type TextSize = \`text-\${Size}\`;
// "text-sm" | "text-md" | "text-lg"

type BgColor = \`bg-\${Color}-\${Shade}\`;
// "bg-blue-100" | "bg-blue-500" | ... (16 combinaisons)

type SpacingScale = 1 | 2 | 4 | 8 | 16;
type Padding = \`p-\${SpacingScale}\` | \`px-\${SpacingScale}\` | \`py-\${SpacingScale}\`;

// Composant avec variants typés
type BadgeVariant = 'success' | 'warning' | 'error' | 'info';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  variant: BadgeVariant;
  size?: BadgeSize;
  label: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  warning: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  error: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-1.5 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
};

function Badge({ variant, size = 'md', label }: BadgeProps) {
  return (
    <span className={\`inline-flex items-center rounded-full font-medium \${variantClasses[variant]} \${sizeClasses[size]}\`}>
      {label}
    </span>
  );
}

export function TemplateLiteralTypesDemo() {
  const variants: BadgeVariant[] = ['success', 'warning', 'error', 'info'];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {variants.map(v => <Badge key={v} variant={v} label={v.charAt(0).toUpperCase() + v.slice(1)} />)}
      </div>
      <div className="flex flex-wrap gap-2">
        {variants.map(v => <Badge key={v} variant={v} size="sm" label={v} />)}
      </div>
    </div>
  );
}`,
      },
    ],
  },
  {
    id: 'tailwind',
    title: 'Design System Tailwind 4',
    description: '@theme, Container Queries, Variants dynamiques, Dark mode',
    category: 'tailwind',
    icon: 'Paintbrush',
    lessons: [
      {
        id: 'theme-directive',
        title: '@theme & Tokens CSS',
        description:
          'Définir des design tokens personnalisés directement en CSS avec la directive @theme de Tailwind 4.',
        notes: [
          'Tailwind 4 utilise CSS natif pour les tokens — plus de tailwind.config.js',
          '@theme génère des custom properties CSS et des classes utilitaires',
          'Compatible avec les CSS variables existantes',
          'Plus performant car le design system est dans le CSS, pas en JS',
        ],
        code: `/* globals.css — Tailwind 4 */
@import "tailwindcss";

@theme {
  /* Palette primaire personnalisée */
  --color-brand-50: oklch(97% 0.02 240);
  --color-brand-500: oklch(55% 0.18 240);
  --color-brand-900: oklch(25% 0.10 240);

  /* Typographie */
  --font-display: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* Espacement personnalisé */
  --spacing-18: 4.5rem;
  --spacing-88: 22rem;

  /* Rayons de bordure */
  --radius-card: 0.75rem;
  --radius-pill: 9999px;
}

/* Utilisation des tokens générés automatiquement */
/* bg-brand-500, text-brand-50, font-display, p-18, rounded-card... */`,
      },
      {
        id: 'dark-mode',
        title: 'Dark Mode',
        description:
          'Implémenter un toggle dark/light avec persistance, classes Tailwind et transitions douces.',
        notes: [
          'class strategy : dark mode activé par la classe .dark sur <html>',
          'Persister en localStorage pour respecter la préférence utilisateur',
          'prefers-color-scheme pour le mode initial',
          'Tailwind 4 : dark: variant fonctionne aussi avec @media',
        ],
        code: `import { useState, useEffect } from 'react';

function useDarkMode() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return [dark, setDark] as const;
}

export function DarkModeDemo() {
  const [dark, setDark] = useState(false);

  return (
    <div className={\`rounded-xl p-6 transition-colors duration-300 \${
      dark ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900'
    } border border-slate-200 dark:border-slate-700\`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Aperçu Dark Mode</h3>
        <button
          onClick={() => setDark(d => !d)}
          className={\`relative w-12 h-6 rounded-full transition-colors duration-300 \${
            dark ? 'bg-blue-600' : 'bg-slate-300'
          }\`}
        >
          <span className={\`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 \${
            dark ? 'translate-x-6' : 'translate-x-0'
          }\`} />
        </button>
      </div>
      <div className="space-y-2 text-sm">
        <p className={dark ? 'text-slate-300' : 'text-slate-600'}>
          Les classes dark: s'activent automatiquement.
        </p>
        <div className={\`px-3 py-2 rounded-lg text-xs font-mono \${
          dark ? 'bg-slate-800 text-slate-300' : 'bg-slate-50 text-slate-600'
        }\`}>
          bg-white dark:bg-slate-900
        </div>
      </div>
    </div>
  );
}`,
      },
      {
        id: 'dynamic-variants',
        title: 'Variants Dynamiques',
        description:
          'group-hover, peer-checked, has-[...] : des variants puissants pour des interactions CSS sans JavaScript.',
        notes: [
          'group : appliquer des styles aux enfants en fonction du parent hovered',
          'peer : styles basés sur l\'état d\'un élément frère',
          'has-[] : sélecteur CSS :has() wrappé en Tailwind',
          'Ces variants réduisent le JavaScript nécessaire pour les interactions UI',
        ],
        code: `export function DynamicVariantsDemo() {
  return (
    <div className="space-y-6">
      {/* group-hover */}
      <div>
        <p className="text-xs text-slate-500 mb-2 uppercase tracking-wide">group-hover</p>
        <div className="group flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors flex items-center justify-center">
            <span className="text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">👤</span>
          </div>
          <div>
            <p className="font-medium text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              Yosra Houas
            </p>
            <p className="text-xs text-slate-400 group-hover:text-blue-400 transition-colors">
              Frontend Lead
            </p>
          </div>
          <span className="ml-auto text-slate-300 group-hover:text-blue-500 transition-colors text-lg">→</span>
        </div>
      </div>

      {/* peer */}
      <div>
        <p className="text-xs text-slate-500 mb-2 uppercase tracking-wide">peer</p>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" className="peer sr-only" defaultChecked />
            <div className="w-5 h-5 rounded border-2 border-slate-300 peer-checked:border-blue-600 peer-checked:bg-blue-600 transition-colors flex items-center justify-center">
              <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <span className="text-sm peer-checked:text-blue-600 peer-checked:font-medium transition-colors">
              Option activée
            </span>
          </label>
        </div>
      </div>

      {/* has-[] */}
      <div>
        <p className="text-xs text-slate-500 mb-2 uppercase tracking-wide">has-[input:focus]</p>
        <div className="has-[input:focus]:ring-2 has-[input:focus]:ring-blue-500 has-[input:focus]:border-blue-500 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 transition-all">
          <p className="text-xs text-slate-400 mb-1">Label (réagit au focus de l'input)</p>
          <input
            type="text"
            placeholder="Cliquez ici..."
            className="w-full text-sm bg-transparent outline-none"
          />
        </div>
      </div>
    </div>
  );
}`,
      },
    ],
  },
  {
    id: 'patterns',
    title: 'Patterns Avancés',
    description: 'Compound Components, Error Boundaries, Portals',
    category: 'patterns',
    icon: 'Layers',
    lessons: [
      {
        id: 'compound-components',
        title: 'Compound Components',
        description:
          'Architecture de composants complexes avec Context interne : Tabs, Accordion avec une API déclarative élégante.',
        notes: [
          'Le Context interne évite le prop drilling entre sous-composants',
          'L\'API déclarative est plus lisible que des props complexes',
          'Pattern utilisé par Radix UI, HeadlessUI, React Aria',
          'Combiner avec forwardRef pour les composants accessibles',
        ],
        code: `import { createContext, useContext, useState } from 'react';

// Context interne — non exporté
interface TabsContextValue {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('useTabs doit être dans <Tabs>');
  return ctx;
}

// Composant principal
function Tabs({ children, defaultTab }: { children: React.ReactNode; defaultTab: string }) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

// Sous-composants
function TabList({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex border-b border-slate-200 dark:border-slate-700 mb-4">
      {children}
    </div>
  );
}

function Tab({ id, children }: { id: string; children: React.ReactNode }) {
  const { activeTab, setActiveTab } = useTabs();
  const isActive = activeTab === id;
  return (
    <button
      onClick={() => setActiveTab(id)}
      className={\`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px \${
        isActive
          ? 'border-blue-600 text-blue-600'
          : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
      }\`}
    >
      {children}
    </button>
  );
}

function TabPanel({ id, children }: { id: string; children: React.ReactNode }) {
  const { activeTab } = useTabs();
  if (activeTab !== id) return null;
  return <div className="text-sm text-slate-600 dark:text-slate-300">{children}</div>;
}

// API déclarative élégante
Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;

export function CompoundComponentsDemo() {
  return (
    <Tabs defaultTab="overview">
      <Tabs.List>
        <Tabs.Tab id="overview">Vue d'ensemble</Tabs.Tab>
        <Tabs.Tab id="api">API</Tabs.Tab>
        <Tabs.Tab id="examples">Exemples</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="overview">
        <p>Les Compound Components partagent un état via Context interne.</p>
        <p className="mt-2">Pattern populaire dans Radix UI et HeadlessUI.</p>
      </Tabs.Panel>
      <Tabs.Panel id="api">
        <code className="block bg-slate-100 dark:bg-slate-800 p-3 rounded-lg text-xs">
          {'<Tabs defaultTab="id">'}
          <br />{'  <Tabs.List>'}
          <br />{'    <Tabs.Tab id="id">Label</Tabs.Tab>'}
          <br />{'  </Tabs.List>'}
          <br />{'  <Tabs.Panel id="id">Contenu</Tabs.Panel>'}
          <br />{'</Tabs>'}
        </code>
      </Tabs.Panel>
      <Tabs.Panel id="examples">
        <p>Utilisé pour Navigation, Formulaires multi-étapes, Dashboards.</p>
      </Tabs.Panel>
    </Tabs>
  );
}`,
      },
      {
        id: 'error-boundaries',
        title: 'Error Boundaries',
        description:
          'Intercepter les erreurs de rendu React avec getDerivedStateFromError et afficher un fallback gracieux.',
        notes: [
          'Les Error Boundaries ne peuvent être que des class components',
          'componentDidCatch pour logger l\'erreur vers un service (Sentry)',
          'Ne capturent PAS les erreurs async — utiliser try/catch ou useActionState',
          'React 19 apporte ErrorBoundary en tant que composant natif (expérimental)',
        ],
        code: `import { Component } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  ErrorBoundaryState
> {
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  state: ErrorBoundaryState = { hasError: false, error: null };

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Logger vers Sentry, Datadog, etc.
    console.error('ErrorBoundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div className="px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200
          dark:border-red-800 rounded-lg">
          <p className="text-sm font-medium text-red-700 dark:text-red-400">
            Erreur dans ce composant
          </p>
          <p className="text-xs text-red-500 mt-1 font-mono">
            {this.state.error?.message}
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-2 text-xs text-red-600 hover:text-red-800 underline"
          >
            Réessayer
          </button>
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
    <div className="px-4 py-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-sm text-green-700 dark:text-green-400">
      Composant fonctionnel
    </div>
  );
}

export function ErrorBoundariesDemo() {
  const [crash, setCrash] = useState(false);

  return (
    <div className="space-y-4">
      <button
        onClick={() => setCrash(c => !c)}
        className={\`px-4 py-2 text-sm rounded-lg font-medium transition-colors \${
          crash
            ? 'bg-green-600 hover:bg-green-700 text-white'
            : 'bg-red-600 hover:bg-red-700 text-white'
        }\`}
      >
        {crash ? 'Réparer le composant' : 'Planter le composant'}
      </button>
      <ErrorBoundary>
        <BuggyComponent shouldCrash={crash} />
      </ErrorBoundary>
    </div>
  );
}`,
      },
    ],
  },
];

export const getCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    foundations: 'Fondations',
    'state-data': 'État & Data',
    typescript: 'TypeScript',
    tailwind: 'Tailwind CSS',
    patterns: 'Patterns',
  };
  return labels[category] ?? category;
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    foundations: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'state-data': 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
    typescript: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
    tailwind: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
    patterns: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  };
  return colors[category] ?? 'bg-slate-100 text-slate-700';
};
