import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C140E] via-[#140F0A] to-[#0B0806] text-[#FB923C] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CreditCard className="w-7 h-7 mb-2 opacity-80" />
        <span className="font-serif text-xs font-medium tracking-wide">
          {fallbackLabel || 'BiositesAI'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
