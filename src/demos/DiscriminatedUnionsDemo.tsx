type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

type ButtonProps =
  | { variant: 'primary'; onClick: () => void; label: string }
  | { variant: 'danger'; onClick: () => void; label: string; confirm?: string }
  | { variant: 'link'; href: string; label: string };

function SmartButton(props: ButtonProps) {
  const base =
    'px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer';

  if (props.variant === 'link') {
    return (
      <a
        href={props.href}
        className={`${base} text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1`}
      >
        {props.label}
        <svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor">
          <path d="M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z" />
        </svg>
      </a>
    );
  }

  if (props.variant === 'danger') {
    return (
      <button
        onClick={() => {
          if (!props.confirm || window.confirm(props.confirm)) props.onClick();
        }}
        className={`${base} bg-red-600 hover:bg-red-700 text-white`}
      >
        {props.label}
      </button>
    );
  }

  return (
    <button
      onClick={props.onClick}
      className={`${base} bg-blue-600 hover:bg-blue-700 text-white`}
    >
      {props.label}
    </button>
  );
}

function AsyncDisplay<T extends { title: string }>({
  state,
}: {
  state: AsyncState<T>;
}) {
  switch (state.status) {
    case 'idle':
      return (
        <p className="text-slate-400 dark:text-slate-500 text-sm">
          En attente...
        </p>
      );
    case 'loading':
      return (
        <p className="text-blue-500 text-sm flex items-center gap-2">
          <span className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          Chargement...
        </p>
      );
    case 'error':
      return (
        <p className="text-red-500 text-sm">Erreur : {state.message}</p>
      );
    case 'success':
      return (
        <p className="text-green-600 dark:text-green-400 text-sm font-medium">
          {state.data.title}
        </p>
      );
  }
}

export function DiscriminatedUnionsDemo() {
  const variants: AsyncState<{ title: string }>[] = [
    { status: 'idle' },
    { status: 'loading' },
    { status: 'success', data: { title: 'Données chargées avec succès !' } },
    { status: 'error', message: 'Réseau indisponible' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wide mb-2 font-medium">
          SmartButton — variant discriminant
        </p>
        <div className="flex flex-wrap gap-2">
          <SmartButton
            variant="primary"
            onClick={() => alert('Primary!')}
            label="Primary"
          />
          <SmartButton
            variant="danger"
            onClick={() => alert('Supprimé!')}
            label="Supprimer"
            confirm="Confirmer la suppression ?"
          />
          <SmartButton variant="link" href="#" label="En savoir plus" />
        </div>
      </div>
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wide mb-2 font-medium">
          AsyncState — états exhaustifs
        </p>
        <div className="space-y-2 px-3 py-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
          {variants.map((s, i) => (
            <AsyncDisplay key={i} state={s} />
          ))}
        </div>
      </div>
    </div>
  );
}
