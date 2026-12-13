
import React from 'react';

const OptimizedImage = ({
  avif,
  webp,
  fallback,
  alt = '',
  className,
  loading = 'lazy',
  ...props
}) => {
  return (
    <picture>
      <source srcSet={avif} type="image/avif" />
      <source srcSet={webp} type="image/webp" />

      <img
        src={fallback}
        alt={alt}
        className={className}
        loading={loading}
        decoding="async"
        {...props}
      />
    </picture>
  );
};

export default OptimizedImage;
