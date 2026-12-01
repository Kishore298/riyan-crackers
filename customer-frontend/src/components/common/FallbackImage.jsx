import React, { useState, useEffect } from 'react';

const DEFAULT_LOGO = '/riyan-crackers-logo.png';

/**
 * Renders a product/combo image and falls back to the business logo
 * when no image URL is available or if loading fails.
 */
const FallbackImage = ({
  src,
  fallbackSrc = DEFAULT_LOGO,
  alt = '',
  className = 'w-full h-full object-cover',
  fallbackClassName = 'w-full h-full object-contain p-2 bg-white',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <img
        src={fallbackSrc || DEFAULT_LOGO}
        alt={alt}
        className={fallbackClassName}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
    />
  );
};

export default FallbackImage;
