'use client';

import React, { memo, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface TokenLogoProps {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 24,
  md: 32,
  lg: 48,
};

const TokenLogo = memo(function TokenLogo({
  src,
  alt,
  size = 'md',
  className,
}: TokenLogoProps) {
  const [error, setError] = useState(false);
  const pixelSize = sizeMap[size];

  if (!src || error) {
    // Fallback to first letter of alt
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold',
          className
        )}
        style={{ width: pixelSize, height: pixelSize, fontSize: pixelSize / 2 }}
      >
        {alt.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <div className={cn('relative rounded-full overflow-hidden', className)}>
      <Image
        src={src}
        alt={alt}
        width={pixelSize}
        height={pixelSize}
        className="object-cover"
        onError={() => setError(true)}
      />
    </div>
  );
});

TokenLogo.displayName = 'TokenLogo';

export default TokenLogo;
