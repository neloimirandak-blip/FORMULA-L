import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  scrimClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  scrimClassName = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#0B0714] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#160D29] via-[#0B0714] to-[#05030A] p-6 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#A855F7]/35 bg-[#A855F7]/15 text-[#C084FC]">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="max-w-xs text-xs tracking-wide text-zinc-400">{alt}</p>
        </div>
      )}
      {scrimClassName && <div className={scrimClassName} aria-hidden="true" />}
    </div>
  );
}
