import React, { useState } from 'react';
import { Coffee } from 'lucide-react';
import { cn } from '../../lib/utils';

interface CafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const CafeImage: React.FC<CafeImageProps> = ({
  src,
  alt,
  className,
  fallbackTitle,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center bg-gradient-to-br from-[#2B1D16] via-[#1A120E] to-[#0D0907] text-[#E5B869]/80 p-6 text-center',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Coffee className="w-8 h-8 mb-2 opacity-70" />
        <span className="font-display text-lg text-[#FAF6F0]/90">
          {fallbackTitle || alt}
        </span>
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
      {...rest}
    />
  );
};
