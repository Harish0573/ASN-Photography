import sizes from '../data/sizes.json';
import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';

interface SmartImageProps {
  src: string;

  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
}

export function SmartImage({
  src,

  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  loading = 'lazy',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);
  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#191612] via-[#12100E] to-[#0A0908] text-[#C9A45C]/80 border border-[#2A241C] ${containerClassName || className}`}
        role="img"
        aria-label={alt}
      >
        <Camera className="w-7 h-7 mb-2 opacity-70" strokeWidth={1.3} />
        <span className="text-xs text-[#B5AC9E] text-center px-4 max-w-[220px] leading-relaxed">
          ASN Photography Memories
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={sizes[src]}
      sizes={loading === 'eager' ? '100vw' : '(max-width: 760px) 100vw, 50vw'}
      decoding="async"
      fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
