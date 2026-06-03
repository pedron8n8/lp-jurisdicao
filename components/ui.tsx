import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Container central com largura e respiro consistentes. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-content px-6', className)}>{children}</div>;
}

/** Rótulo pequeno acima dos títulos de seção. */
export function Eyebrow({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider',
        tone === 'light'
          ? 'border-accent-600/20 bg-accent-50 text-accent-700'
          : 'border-white/15 bg-white/5 text-accent-400',
        className,
      )}
    >
      {children}
    </span>
  );
}
