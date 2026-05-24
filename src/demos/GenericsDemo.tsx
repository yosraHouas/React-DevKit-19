interface Column<T> {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

function Table<T extends object>({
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
            <th
              key={String(col.key)}
              className="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-400 text-xs uppercase tracking-wide"
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map(row => (
          <tr
            key={keyExtractor(row)}
            className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
          >
            {columns.map(col => (
              <td key={String(col.key)} className="px-3 py-2.5 text-slate-700 dark:text-slate-300">
                {col.render ? col.render(row[col.key], row) : String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface User {
  id: number;
  name: string;
  role: string;
  active: boolean;
}

const users: User[] = [
  { id: 1, name: 'Yosra Houas', role: 'Admin', active: true },
  { id: 2, name: 'Bob Dupont', role: 'Editor', active: false },
  { id: 3, name: 'Carol Petit', role: 'Viewer', active: true },
];

const columns: Column<User>[] = [
  { key: 'name', header: 'Nom' },
  { key: 'role', header: 'Rôle' },
  {
    key: 'active',
    header: 'Statut',
   render: value => {
  const isActive = Boolean(value);

  return (
    <span
      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
        isActive
          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-500'
      }`}
    >
      {isActive ? 'Actif' : 'Inactif'}
    </span>
  );
},
  },
];

export function GenericsDemo() {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <Table data={users} columns={columns} keyExtractor={u => String(u.id)} />
    </div>
  );
}
