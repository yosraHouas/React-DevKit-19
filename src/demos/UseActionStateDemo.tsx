// UseActionStateDemo.tsx — version corrigée
import { useActionState } from '../hooks/react19Polyfills'; // ✅ import centralisé

interface FormState {
  message: string;
  success: boolean;
  errors?: { email?: string; name?: string };
}

async function submitForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  await new Promise(resolve => setTimeout(resolve, 1000));

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;

  const errors: FormState['errors'] = {};
  if (!name || name.length < 2) errors.name = 'Nom trop court (min 2 caractères)';
  if (!email?.includes('@')) errors.email = 'Adresse email invalide';

  if (Object.keys(errors).length > 0) {
    return { message: '', success: false, errors };
  }

  return {
    message: `Bienvenue, ${name} ! Connecté avec ${email}`,
    success: true,
  };
}


export function UseActionStateDemo() {
  const [state, dispatch, isPending] = useActionState(submitForm, {
    message: '',
    success: false,
  });

  // ⚠️ Le polyfill retourne dispatch(payload), pas un handleSubmit d'événement
  // Donc on adapte le onSubmit du formulaire :
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    dispatch(formData); // ✅ on passe FormData directement au dispatch
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
          Nom complet
        </label>
        <input
          name="name"
          placeholder="Yosra Houas"
          defaultValue="Yosra"
          className={`w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 transition-colors ${
            state.errors?.name
              ? 'border-red-400 focus:ring-red-400'
              : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500'
          }`}
        />
        {state.errors?.name && (
          <p className="mt-1 text-xs text-red-500">{state.errors.name}</p>
        )}
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
          Email
        </label>
        <input
          name="email"
          type="email"
          placeholder="yosra@exemple.com"
          defaultValue="invalide"
          className={`w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 transition-colors ${
            state.errors?.email
              ? 'border-red-400 focus:ring-red-400'
              : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500'
          }`}
        />
        {state.errors?.email && (
          <p className="mt-1 text-xs text-red-500">{state.errors.email}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg text-sm font-medium transition-colors"
      >
        {isPending && (
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
        )}
        {isPending ? 'Validation...' : 'Soumettre le formulaire'}
      </button>
      {state.success && (
        <div className="px-4 py-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-sm text-green-700 dark:text-green-400">
          {state.message}
        </div>
      )}
    </form>
  );
}