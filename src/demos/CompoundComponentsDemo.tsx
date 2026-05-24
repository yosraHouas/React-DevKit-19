import { createContext, useContext, useState } from 'react';

interface TabsContextValue {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('useTabs must be used within <Tabs>');
  return ctx;
}

function TabsRoot({
  children,
  defaultTab,
}: {
  children: React.ReactNode;
  defaultTab: string;
}) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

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
      className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-all ${
        isActive
          ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
          : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
      }`}
    >
      {children}
    </button>
  );
}

function TabPanel({ id, children }: { id: string; children: React.ReactNode }) {
  const { activeTab } = useTabs();
  if (activeTab !== id) return null;
  return (
    <div className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
      {children}
    </div>
  );
}

const Tabs = Object.assign(TabsRoot, {
  List: TabList,
  Tab,
  Panel: TabPanel,
});

export function CompoundComponentsDemo() {
  return (
    <Tabs defaultTab="overview">
      <Tabs.List>
        <Tabs.Tab id="overview">Vue d'ensemble</Tabs.Tab>
        <Tabs.Tab id="api">API</Tabs.Tab>
        <Tabs.Tab id="examples">Exemples</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="overview">
        <p>
          Les Compound Components partagent un état via un Context interne non
          exporté. L'API déclarative est plus claire qu'une longue liste de props.
        </p>
        <p className="text-slate-400 text-xs">
          Pattern utilisé par Radix UI, HeadlessUI, React Aria.
        </p>
      </Tabs.Panel>
      <Tabs.Panel id="api">
        <div className="bg-slate-900 dark:bg-slate-950 rounded-lg p-3 text-xs font-mono text-green-400">
          <p className="text-slate-500">{'// API déclarative'}</p>
          <p>{'<Tabs defaultTab="id">'}</p>
          <p className="ml-4">{'<Tabs.List>'}</p>
          <p className="ml-8">{'<Tabs.Tab id="id">Label</Tabs.Tab>'}</p>
          <p className="ml-4">{'</Tabs.List>'}</p>
          <p className="ml-4">{'<Tabs.Panel id="id">'}</p>
          <p className="ml-8">{'Contenu'}</p>
          <p className="ml-4">{'</Tabs.Panel>'}</p>
          <p>{'</Tabs>'}</p>
        </div>
      </Tabs.Panel>
      <Tabs.Panel id="examples">
        <p>
          Ce pattern est idéal pour : Navigation, Formulaires multi-étapes,
          Accordions, Dropdowns, et tout composant avec sous-états partagés.
        </p>
      </Tabs.Panel>
    </Tabs>
  );
}
