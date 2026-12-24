// src/components/ui/AssetImage.tsx
import React, { useEffect, useState } from 'react';

interface AssetImageProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  fallbackNode?: React.ReactNode;
}

export const AssetImage: React.FC<AssetImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className = '',
  imgClassName = '',
  fit = 'cover',
  fallbackNode,
}) => {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'failed'>(
    src ? 'primary' : fallbackSrc ? 'fallback' : 'failed'
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setStage(src ? 'primary' : fallbackSrc ? 'fallback' : 'failed');
    setLoaded(false);
  }, [src, fallbackSrc]);

  const activeUrl = stage === 'primary' ? src : stage === 'fallback' ? fallbackSrc : undefined;

  const handleError = () => {
    if (stage === 'primary' && fallbackSrc && fallbackSrc !== src) {
      setStage('fallback');
      setLoaded(false);
    } else {
      setStage('failed');
    }
  };

  if (!activeUrl || stage === 'failed') {
    return (
      <div
        className={`relative overflow-hidden flex items-center justify-center bg-slate-200 dark:bg-slate-800 ${className}`}
      >
        {fallbackNode ?? (
          <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-300 uppercase">
            {alt.slice(0, 3)}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-200 dark:bg-slate-800 ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800" />
      )}
      <img
        src={activeUrl}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`w-full h-full transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${fit === 'contain' ? 'object-contain p-1.5' : 'object-cover'} ${imgClassName}`}
      />
    </div>
  );
};
