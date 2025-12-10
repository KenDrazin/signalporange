import { useState, useEffect } from "react";

interface ImageWithFallbackProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'onError'> {
  src: string;
  alt: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  onError?: () => void;
}

export function ImageWithFallback({
  src,
  alt,
  className = "",
  fallbackTitle,
  fallbackSubtitle,
  onError,
  ...imgProps
}: ImageWithFallbackProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [src]);

  const handleError = () => {
    setImageError(true);
    onError?.();
  };

  if (imageError) {
    return (
      <div className={`bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center ${className}`}>
        <div className="text-center text-white/90 px-4">
          {fallbackTitle && <h4 className="font-headline font-bold text-lg mb-1">{fallbackTitle}</h4>}
          {fallbackSubtitle && <p className="text-xs opacity-80">{fallbackSubtitle}</p>}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
      decoding="async"
      {...imgProps}
    />
  );
}
