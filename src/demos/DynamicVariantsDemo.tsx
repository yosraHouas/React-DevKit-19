export function DynamicVariantsDemo() {
  return (
    <div className="space-y-6">
      {/* group-hover */}
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wide mb-2 font-medium">
          group-hover — styles enfants liés au parent
        </p>
        <div className="group flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors flex items-center justify-center text-lg">
            👤
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-slate-800 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
              Yosra Houas
            </p>
            <p className="text-xs text-slate-400 group-hover:text-blue-400 transition-colors">
              Frontend Lead — React 19 expert
            </p>
          </div>
          <span className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 group-hover:translate-x-1 transition-all text-lg">
            →
          </span>
        </div>
      </div>

      {/* peer */}
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wide mb-2 font-medium">
          peer — styles basés sur un frère
        </p>
        <div className="space-y-2">
          {['Notifications email', 'Mode dark automatique', 'Mise à jour auto'].map((label, i) => (
            <label key={label} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                className="peer sr-only"
                defaultChecked={i === 0}
              />
              <div className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 peer-checked:border-blue-600 peer-checked:bg-blue-600 transition-all flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm text-slate-600 dark:text-slate-400 peer-checked:text-slate-900 dark:peer-checked:text-slate-100 peer-checked:font-medium transition-colors">
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* has-[] */}
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wide mb-2 font-medium">
          has-[input:focus] — parent réagit au focus enfant
        </p>
        <div className="has-[input:focus]:ring-2 has-[input:focus]:ring-blue-500 has-[input:focus]:border-blue-400 border-2 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 transition-all">
          <p className="text-xs text-slate-400 mb-1.5 has-[input:focus]:text-blue-500 transition-colors">
            Label (réagit au focus de l'input)
          </p>
          <input
            type="text"
            placeholder="Cliquez pour voir has-[] en action..."
            className="w-full text-sm bg-transparent outline-none text-slate-700 dark:text-slate-300 placeholder-slate-300 dark:placeholder-slate-600"
          />
        </div>
      </div>
    </div>
  );
}
