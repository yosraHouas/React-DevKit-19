import { useState, Suspense } from 'react';
import { BookOpen, Code2, ChevronLeft, ChevronRight, Lightbulb, ArrowLeftRight } from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import { demoRegistry } from './DemoRegistry';
import { modules, getCategoryColor, getCategoryLabel } from '../data/modules';
import type { Lesson, Module } from '../types';

interface LessonViewProps {
  module: Module;
  lesson: Lesson;
  onNavigate: (moduleId: string, lessonId: string) => void;
}

function flatLessons() {
  return modules.flatMap(m => m.lessons.map(l => ({ moduleId: m.id, lessonId: l.id })));
}

export function LessonView({ module, lesson, onNavigate }: LessonViewProps) {
  const [tab, setTab] = useState<'preview' | 'before'>('preview');
  const [codePanel, setCodePanel] = useState<'code' | 'before'>('code');

  const Demo = demoRegistry[lesson.id];

  const all = flatLessons();
  const currentIdx = all.findIndex(
    e => e.moduleId === module.id && e.lessonId === lesson.id
  );
  const prev = currentIdx > 0 ? all[currentIdx - 1] : null;
  const next = currentIdx < all.length - 1 ? all[currentIdx + 1] : null;

  const prevLesson = prev
    ? modules.find(m => m.id === prev.moduleId)?.lessons.find(l => l.id === prev.lessonId)
    : null;
  const nextLesson = next
    ? modules.find(m => m.id === next.moduleId)?.lessons.find(l => l.id === next.lessonId)
    : null;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden">
      {/* Lesson Header */}
      <div className="flex-shrink-0 px-6 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getCategoryColor(module.category)}`}>
                {getCategoryLabel(module.category)}
              </span>
              {lesson.tags?.map(tag => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white truncate">
              {lesson.title}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
              {lesson.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main content — split panels */}
      <div className="flex-1 min-h-0 overflow-hidden flex flex-col lg:flex-row">
        {/* Left panel — Preview */}
        <div className="flex flex-col lg:w-1/2 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 min-h-0">
          <div className="flex items-center gap-1 px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex-shrink-0">
            <button
              onClick={() => setTab('preview')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                tab === 'preview'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <BookOpen size={12} />
              Preview
            </button>
            {lesson.before && (
              <button
                onClick={() => setTab('before')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  tab === 'before'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                <ArrowLeftRight size={12} />
                Avant React 19
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {tab === 'preview' ? (
              <Suspense
                fallback={
                  <div className="flex items-center justify-center h-32">
                    <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  </div>
                }
              >
                {Demo ? (
                  <Demo />
                ) : (
                  <div className="flex items-center justify-center h-24 text-sm text-slate-400 dark:text-slate-600">
                    Demo interactive à venir
                  </div>
                )}
              </Suspense>
            ) : (
              lesson.before && (
                <CodeBlock
                  code={lesson.before}
                  title="avant.tsx"
                  label="React 18"
                />
              )
            )}
          </div>
        </div>

        {/* Right panel — Code */}
        <div className="flex flex-col lg:w-1/2 min-h-0">
          <div className="flex items-center gap-1 px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex-shrink-0">
            <button
              onClick={() => setCodePanel('code')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                codePanel === 'code'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <Code2 size={12} />
              Code source
            </button>
            {lesson.notes && lesson.notes.length > 0 && (
              <button
                onClick={() => setCodePanel('before')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  codePanel === 'before'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                <Lightbulb size={12} />
                Notes
              </button>
            )}
          </div>

          <div className="flex-1 overflow-hidden p-4">
            {codePanel === 'code' ? (
              <CodeBlock code={lesson.code} title={`${lesson.id}.tsx`} />
            ) : (
              <div className="space-y-2">
                {lesson.notes?.map((note, i) => (
                  <div
                    key={i}
                    className="flex gap-3 px-4 py-3 rounded-lg bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30"
                  >
                    <Lightbulb
                      size={14}
                      className="text-amber-500 flex-shrink-0 mt-0.5"
                    />
                    <p className="text-sm text-slate-700 dark:text-slate-300">{note}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation footer */}
      <div className="flex-shrink-0 flex items-center justify-between px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
        {prev && prevLesson ? (
          <button
            onClick={() => onNavigate(prev.moduleId, prev.lessonId)}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="hidden sm:block">{prevLesson.title}</span>
          </button>
        ) : (
          <div />
        )}

        <span className="text-xs text-slate-400">
          {currentIdx + 1} / {all.length}
        </span>

        {next && nextLesson ? (
          <button
            onClick={() => onNavigate(next.moduleId, next.lessonId)}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors group"
          >
            <span className="hidden sm:block">{nextLesson.title}</span>
            <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
