import type { ReactNode } from 'react';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  eyebrow,
  actions,
  className = '',
}: PageHeaderProps) {
  return (
    <header
      className={[
        'flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between pb-6 border-b border-[var(--am-border)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="min-w-0 space-y-1">
        {eyebrow && (
          <p className="text-xs font-medium text-[var(--am-primary)]">{eyebrow}</p>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-[var(--am-text-title)]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-[var(--am-text-secondary)] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
      )}
    </header>
  );
}
