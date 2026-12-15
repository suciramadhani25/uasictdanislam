import { useEffect, useState } from 'react';

export interface KegiatanImageProps {
  src?: string;
  alt: string;
  className?: string;
  lazy?: boolean;
}

export function KegiatanImage({
  src,
  alt,
  className = '',
  lazy = false,
}: KegiatanImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showFallback = !src || hasError;

  return (
    <div
      className={[
        'bg-[var(--am-pastel)] border border-[#DCECE3] overflow-hidden',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {!showFallback ? (
        <img
          src={src}
          alt={alt}
          loading={lazy ? 'lazy' : undefined}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          aria-label={alt}
          role="img"
          className="h-full w-full bg-[var(--am-pastel)]"
        />
      )}
    </div>
  );
}
