import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  label?: string;
}

function tokenize(code: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let remaining = code;
  let key = 0;

  const patterns: [string, string][] = [
    ['comment', '//(.*?)$|/\\*[\\s\\S]*?\\*/'],
    ['string', '`[^`]*`|"[^"]*"|\'[^\']*\''],
    ['keyword', '\\b(import|export|from|const|let|var|function|async|await|return|if|else|switch|case|default|break|new|class|extends|interface|type|typeof|keyof|in|of|for|while|try|catch|throw|null|undefined|true|false|as|satisfies)\\b'],
    ['builtin', '\\b(useState|useEffect|useContext|useRef|useMemo|useCallback|useReducer|useTransition|useOptimistic|useActionState|useFormStatus|Suspense|createContext|forwardRef|Component|React|Promise|Array|Object|String|Number|Boolean|Record|Partial|Required|Readonly)\\b'],
    ['type', '\\b([A-Z][A-Za-z0-9]*(?:<[^>]*>)?)\\b'],
    ['number', '\\b(\\d+)\\b'],
    ['operator', '(=>|\\?\\.|\\?\\.\\.|\\?\\?|===|!==|>=|<=|&&|\\|\\||[+\\-*/%=<>!&|^~])'],
    ['punctuation', '([{}()\\[\\].,;:])'],
  ];

  while (remaining.length > 0) {
    let matched = false;

    for (const [type, pattern] of patterns) {
      const regex = new RegExp(`^(${pattern})`, 'm');
      const match = regex.exec(remaining);
      if (match && match.index === 0) {
        const text = match[0];
        const className = {
          comment: 'text-slate-400 dark:text-slate-500 italic',
          string: 'text-green-600 dark:text-green-400',
          keyword: 'text-blue-600 dark:text-blue-400 font-medium',
          builtin: 'text-teal-600 dark:text-teal-400',
          type: 'text-sky-600 dark:text-sky-400',
          number: 'text-amber-600 dark:text-amber-400',
          operator: 'text-slate-600 dark:text-slate-300',
          punctuation: 'text-slate-500 dark:text-slate-400',
        }[type] ?? '';

        nodes.push(
          <span key={key++} className={className}>
            {text}
          </span>
        );
        remaining = remaining.slice(text.length);
        matched = true;
        break;
      }
    }

    if (!matched) {
      const char = remaining[0];
      nodes.push(<span key={key++}>{char}</span>);
      remaining = remaining.slice(1);
    }
  }

  return nodes;
}

export function CodeBlock({ code, title, label }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const lines = code.split('\n');

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex-shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400 dark:bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-amber-400 dark:bg-amber-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-400 dark:bg-green-500/70" />
        </div>
        {(title || label) && (
          <span className="ml-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
            {title ?? label}
          </span>
        )}
        <button
          onClick={handleCopy}
          className="ml-auto flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {copied ? (
            <>
              <Check size={12} className="text-green-500" />
              <span className="text-green-500">Copié</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              Copier
            </>
          )}
        </button>
      </div>
      <div className="flex-1 overflow-auto bg-white dark:bg-slate-950">
        <pre className="text-xs leading-relaxed p-4 font-mono min-w-max">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex">
                <span className="select-none w-8 text-right pr-4 text-slate-300 dark:text-slate-700 flex-shrink-0">
                  {i + 1}
                </span>
                <span className="flex-1 text-slate-800 dark:text-slate-200">
                  {tokenize(line)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
