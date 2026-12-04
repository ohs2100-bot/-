import { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0B192C] text-white/75 select-none ${className}`}
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 25%, rgba(197, 160, 89, 0.22), transparent 55%), linear-gradient(145deg, var(--brand-primary), #09121F)',
        }}
      >
        <Building2 className="w-9 h-9 opacity-60 mb-2" style={{ color: 'var(--brand-accent)' }} />
        <span className="text-xs tracking-wide opacity-80 px-4 text-center">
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
    />
  );
}
