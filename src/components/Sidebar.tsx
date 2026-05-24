import { Atom, Database, Code2, Paintbrush, Layers, ChevronRight } from 'lucide-react';
import { modules, getCategoryColor } from '../data/modules';
import type { Module } from '../types';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Atom,
  Database,
  Code2,
  Paintbrush,
  Layers,
};

interface SidebarProps {
  activeModuleId: string;
  activeLessonId: string;
  onSelect: (moduleId: string, lessonId: string) => void;
  open: boolean;
  onClose: () => void;
}

function ModuleGroup({
  module,
  activeModuleId,
  activeLessonId,
  onSelect,
}: {
  module: Module;
  activeModuleId: string;
  activeLessonId: string;
  onSelect: (moduleId: string, lessonId: string) => void;
}) {
  const Icon = iconMap[module.icon] ?? Atom;
  const isActive = module.id === activeModuleId;

  return (
    <div className="mb-1">
      <div
        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg mb-0.5 ${
          isActive
            ? 'bg-slate-100 dark:bg-slate-800'
            : ''
        }`}
      >
        <div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 ${
          isActive ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'
        }`}>
          <Icon size={12} className={isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'} />
        </div>
        <span className={`text-xs font-semibold uppercase tracking-wider truncate ${
          isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
        }`}>
          {module.title}
        </span>
      </div>

      <ul className="ml-3 pl-3 border-l border-slate-100 dark:border-slate-800 space-y-0.5">
        {module.lessons.map((lesson) => {
          const isLessonActive = isActive && lesson.id === activeLessonId;
          return (
            <li key={lesson.id}>
              <button
                onClick={() => onSelect(module.id, lesson.id)}
                className={`w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors group ${
                  isLessonActive
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <ChevronRight
                  size={10}
                  className={`flex-shrink-0 transition-transform ${
                    isLessonActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                  }`}
                />
                {lesson.title}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Sidebar({ activeModuleId, activeLessonId, onSelect, open, onClose }: SidebarProps) {
  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const activeModuleIndex = modules.findIndex(m => m.id === activeModuleId);
  const lessonsBeforeActive = modules
    .slice(0, activeModuleIndex)
    .reduce((sum, m) => sum + m.lessons.length, 0);
  const activeModule = modules.find(m => m.id === activeModuleId);
  const activeLessonIndex = activeModule?.lessons.findIndex(l => l.id === activeLessonId) ?? 0;
  const completedCount = lessonsBeforeActive + activeLessonIndex + 1;

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static top-14 bottom-0 left-0 z-40 w-64 flex-shrink-0 flex flex-col
          bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800
          transition-transform duration-200 ease-in-out lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Progress */}
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-slate-500 dark:text-slate-400">Progression</span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {completedCount}/{totalLessons}
            </span>
          </div>
          <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-500"
              style={{ width: `${(completedCount / totalLessons) * 100}%` }}
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {modules.map((module) => (
            <ModuleGroup
              key={module.id}
              module={module}
              activeModuleId={activeModuleId}
              activeLessonId={activeLessonId}
              onSelect={onSelect}
            />
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {modules.map((m) => (
              <span key={m.id} className={`text-xs px-2 py-0.5 rounded-full font-medium ${getCategoryColor(m.category)}`}>
                {m.lessons.length}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-600 mt-1.5">
            {modules.length} modules · {totalLessons} leçons
          </p>
        </div>
      </aside>
    </>
  );
}
