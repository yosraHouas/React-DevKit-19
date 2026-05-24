import { Atom, Database, Code2, Paintbrush, Layers, ArrowRight } from 'lucide-react';
import { modules, getCategoryColor } from '../data/modules';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Atom,
  Database,
  Code2,
  Paintbrush,
  Layers,
};

interface WelcomeScreenProps {
  onStart: (moduleId: string, lessonId: string) => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Hero */}
      <div className="relative overflow-hidden bg-linear-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative px-8 py-14 max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <Atom size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">React 19 DevKit</h1>
              <p className="text-blue-200 text-sm">Living Documentation</p>
            </div>
          </div>
          <p className="text-blue-100 text-lg leading-relaxed max-w-xl">
            Maîtrisez React 19, TypeScript 6 et Tailwind CSS 4 avec des exemples
            interactifs côte-à-côte. Voir le rendu, lire le code source annoté, modifier les inputs.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            {[
              { label: `${totalLessons} leçons`, icon: '📚' },
              { label: 'Code 100% TypeScript', icon: '⚡' },
              { label: 'Demos interactives', icon: '🎮' },
              { label: 'Avant / Après React 18', icon: '↔' },
            ].map(badge => (
              <span
                key={badge.label}
                className="flex items-center gap-1.5 text-sm px-3 py-1.5 bg-white/15 rounded-full"
              >
                <span>{badge.icon}</span>
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Modules grid */}
      <div className="px-8 py-8 max-w-4xl">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-5">
          Modules de formation
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map(module => {
            const Icon = iconMap[module.icon] ?? Atom;
            const firstLesson = module.lessons[0];
            return (
              <button
                key={module.id}
                onClick={() => onStart(module.id, firstLesson.id)}
                className="group text-left p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                    <Icon size={18} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-1">
                  {module.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">
                  {module.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${getCategoryColor(module.category)}`}
                  >
                    {module.lessons.length} leçons
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Stack */}
        <div className="mt-8 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
            Stack technique
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { name: 'React 19', desc: 'Hooks & Server Actions', color: 'text-blue-600 dark:text-blue-400' },
              { name: 'TypeScript 6', desc: 'Types avancés', color: 'text-sky-600 dark:text-sky-400' },
              { name: 'Tailwind CSS 4', desc: '@theme & tokens', color: 'text-cyan-600 dark:text-cyan-400' },
              { name: 'Vite 6', desc: 'Build ultra-rapide', color: 'text-amber-600 dark:text-amber-400' },
            ].map(tech => (
              <div key={tech.name} className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className={`text-sm font-bold ${tech.color}`}>{tech.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
