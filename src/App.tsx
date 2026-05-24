import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { LessonView } from './components/LessonView';
import { WelcomeScreen } from './components/WelcomeScreen';
import { modules } from './data/modules';

type View =
  | { type: 'welcome' }
  | { type: 'lesson'; moduleId: string; lessonId: string };

function App() {
  const [dark, setDark] = useState(() => {
  try {
    const stored = localStorage.getItem('devkit-theme');
    if (stored) return stored === 'dark';
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
});

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [view, setView] = useState<View>({ type: 'welcome' });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('devkit-theme', dark ? 'dark' : 'light');
  }, [dark]);

  function handleNavigate(moduleId: string, lessonId: string) {
    setView({ type: 'lesson', moduleId, lessonId });
    setSidebarOpen(false);
  }

  const activeModule =
    view.type === 'lesson'
      ? modules.find(m => m.id === view.moduleId)
      : undefined;

  const activeLesson =
    view.type === 'lesson'
      ? activeModule?.lessons.find(l => l.id === view.lessonId)
      : undefined;

  const activeModuleId = view.type === 'lesson' ? view.moduleId : '';
  const activeLessonId = view.type === 'lesson' ? view.lessonId : '';

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      <Header
        dark={dark}
        onToggleDark={() => setDark(d => !d)}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(o => !o)}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar
          activeModuleId={activeModuleId}
          activeLessonId={activeLessonId}
          onSelect={handleNavigate}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
          {view.type === 'welcome' || !activeModule || !activeLesson ? (
            <WelcomeScreen onStart={handleNavigate} />
          ) : (
            <LessonView
              module={activeModule}
              lesson={activeLesson}
              onNavigate={handleNavigate}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
