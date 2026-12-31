import { useState } from 'react';
import { Check, Copy, Link2 } from 'lucide-react';

export function CopyField({ value, label }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // clipboard API can be unavailable (e.g. insecure context) — fall back
      const ta = document.createElement('textarea');
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      {label && <p className="label">{label}</p>}
      <div className="flex items-stretch gap-2">
        <div className="input flex min-w-0 flex-1 items-center gap-2 !py-2.5">
          <Link2 className="h-4 w-4 shrink-0 text-blush-300" />
          <span className="truncate text-sm text-white/80">{value}</span>
        </div>
        <button onClick={copy} className="btn btn-primary !px-4" aria-label="Copy link">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
}
