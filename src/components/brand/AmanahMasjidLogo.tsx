import React from 'react';

export interface AmanahMasjidLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showText?: boolean;
  subtitle?: string;
  className?: string;
}

const iconSizes = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
};

export function AmanahMasjidMark({
  size = 'md',
  variant = 'light',
  className = '',
}: Pick<AmanahMasjidLogoProps, 'size' | 'variant' | 'className'>) {
  const isDark = variant === 'dark';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={[iconSizes[size], 'shrink-0', className].filter(Boolean).join(' ')}
    >
      <rect
        width="40"
        height="40"
        rx="10"
        fill="#126B52"
        stroke={isDark ? 'rgba(230, 243, 236, 0.24)' : 'none'}
        strokeWidth={isDark ? '1' : '0'}
      />

      {/* Hilal / Bulan sabit */}
      <path
        d="M21.4 6.2a3.35 3.35 0 1 0 3.05 4.72 2.7 2.7 0 0 1-3.05-4.72Z"
        fill="#E6F3EC"
      />

      {/* Puncak kubah */}
      <rect x="19.3" y="10.4" width="1.4" height="2.2" rx="0.7" fill="#FFFFFF" />

      {/* Kubah utama */}
      <path
        d="M20 12.2C16.2 14.7 12.4 17.2 12.4 20.8H27.6C27.6 17.2 23.8 14.7 20 12.2Z"
        fill="#FFFFFF"
      />

      {/* Badan masjid & gerbang mihrab */}
      <path
        d="M11 22.1h18v7.7a1 1 0 0 1-1 1H12a1 1 0 0 1-1-1v-7.7Z"
        fill="#FFFFFF"
      />
      <path
        d="M16.4 30.8v-4c0-1.95 1.6-3.35 3.6-4.25 2 .9 3.6 2.3 3.6 4.25v4h-7.2Z"
        fill="#123F38"
      />

      {/* Alas pelataran */}
      <rect x="8.5" y="32.2" width="23" height="2.1" rx="1.05" fill="#E6F3EC" />
    </svg>
  );
}

export function AmanahMasjidLogo({
  size = 'md',
  variant = 'light',
  showText = true,
  subtitle,
  className = '',
}: AmanahMasjidLogoProps) {
  const isDark = variant === 'dark';

  return (
    <span className={['inline-flex items-center gap-3 whitespace-nowrap', className].filter(Boolean).join(' ')}>
      <AmanahMasjidMark size={size} variant={variant} />
      {showText && (
        <span className="min-w-0 text-left">
          <span
            className={[
              'block font-bold tracking-tight leading-tight',
              size === 'sm' ? 'text-[16px]' : 'text-[18px]',
              isDark ? 'text-white' : 'text-[var(--am-sidebar)]',
            ].join(' ')}
          >
            AmanahMasjid
          </span>
          {subtitle && (
            <span
              className={[
                'block mt-0.5 text-[10px] font-medium tracking-[0.06em] uppercase',
                isDark ? 'text-white/70' : 'text-[var(--am-text-secondary)]',
              ].join(' ')}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}