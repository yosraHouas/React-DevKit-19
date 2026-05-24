import { useState, useTransition, createContext, useContext } from 'react';

// In React 19: import { useFormStatus } from 'react-dom'
// Polyfill via Context for React 18 demo
const FormPendingContext = createContext(false);

function SubmitButton({ label }: { label: string }) {
  const pending = useContext(FormPendingContext);

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex items-center justify-center gap-2 w-full px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors text-sm"
    >
      {pending ? (
        <>
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Création en cours...
        </>
      ) : (
        label
      )}
    </button>
  );
}

async function createUser(_prev: string, data: FormData): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  const username = data.get('username') as string;
  return `Utilisateur "${username || 'Anonyme'}" créé avec succès !`;
}

export function UseFormStatusDemo() {
  const [result, setResult] = useState('');
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const next = await createUser('', formData);
      setResult(next);
    });
  }

  return (
    <div className="space-y-4">
      <div className="px-3 py-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900 rounded-lg">
        <p className="text-xs text-blue-600 dark:text-blue-400">
          <strong>Pattern :</strong> SubmitButton lit l'état du formulaire parent via Context — sans props. En React 19, useFormStatus() accède directement au form parent.
        </p>
      </div>
      <FormPendingContext.Provider value={isPending}>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Nom d'utilisateur
            </label>
            <input
              name="username"
              placeholder="JohnDoe"
              defaultValue="JohnDoe"
              className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <SubmitButton label="Créer l'utilisateur" />
        </form>
      </FormPendingContext.Provider>
      {result && (
        <div className="px-4 py-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-sm text-green-700 dark:text-green-400">
          {result}
        </div>
      )}
    </div>
  );
}
