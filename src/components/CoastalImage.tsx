import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface CoastalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function CoastalImage({ src, alt, className = '', fallbackLabel }: CoastalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-container via-surface-tint to-secondary p-6 text-center text-on-primary ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-8 h-8 text-tertiary-fixed-dim mb-2 opacity-80" />
        <span className="font-display text-sm font-medium text-tertiary-fixed max-w-[200px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
