type BadgeVariant = 'success' | 'warning' | 'error' | 'info';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  variant: BadgeVariant;
  size?: BadgeSize;
  label: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  success:
    'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  warning:
    'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  error: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-1.5 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3.5 py-1.5 text-base',
};

const dotClasses: Record<BadgeVariant, string> = {
  success: 'bg-green-500',
  warning: 'bg-amber-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
};

function Badge({ variant, size = 'md', label }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotClasses[variant]}`} />
      {label}
    </span>
  );
}

const variants: BadgeVariant[] = ['success', 'warning', 'error', 'info'];
const sizes: BadgeSize[] = ['sm', 'md', 'lg'];

const labels: Record<BadgeVariant, string> = {
  success: 'Déployé',
  warning: 'En attente',
  error: 'Échoué',
  info: 'En cours',
};

export function TemplateLiteralTypesDemo() {
  return (
    <div className="space-y-5">
      {sizes.map(size => (
        <div key={size}>
          <p className="text-xs text-slate-500 uppercase tracking-wide mb-2 font-medium">
            size="{size}"
          </p>
          <div className="flex flex-wrap gap-2">
            {variants.map(v => (
              <Badge key={v} variant={v} size={size} label={labels[v]} />
            ))}
          </div>
        </div>
      ))}
      <div className="px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
          type TextSize = {"`text-${'sm' | 'md' | 'lg'}`"}
          <br />
          <span className="text-slate-400">// "text-sm" | "text-md" | "text-lg"</span>
        </p>
      </div>
    </div>
  );
}
