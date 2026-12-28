import { useState } from 'react';

interface GojoImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function GojoImage({ src, alt, className = '', fallbackLabel }: GojoImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-[#0C1930] to-slate-950 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="h-24 w-24 rounded-full border border-sky-400/30 bg-sky-500/10 blur-xl" />
        {fallbackLabel && (
          <span className="absolute text-sm font-medium tracking-wide text-sky-200/80">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
