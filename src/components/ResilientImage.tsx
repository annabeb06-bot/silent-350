import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  caption,
  className = '',
  width,
  height,
  loading,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#f8fafc] border border-[#e2e8f0] text-[#4b5563] p-6 ${className}`}
      >
        <BookOpen className="w-8 h-8 text-[#1e40af] mb-3" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-[14px] font-medium text-[#111827] text-center">{caption || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
