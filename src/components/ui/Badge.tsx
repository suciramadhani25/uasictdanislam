import type { HTMLAttributes, ReactNode } from 'react';

export type BadgeVariant = 'default' | 'primary' | 'warning' | 'neutral';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const badgeVariants: Record<BadgeVariant, string> = {
  default: 'bg-[var(--am-pastel)] text-[var(--am-text-title)]',
  primary: 'bg-[var(--am-primary)] text-white',
  warning: 'bg-[var(--am-warning-bg)] text-[var(--am-warning-text)]',
  neutral: 'bg-[#EEF3F0] text-[var(--am-text-secondary)]',
};

export function Badge({
  variant = 'default',
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-[8px] px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0',
        badgeVariants[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </span>
  );
}
