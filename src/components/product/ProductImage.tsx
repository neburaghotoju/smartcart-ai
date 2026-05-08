"use client";

import React, { useState, useEffect } from 'react';

interface ProductImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

/**
 * A standardized Image component that uses the native <img> tag 
 * to ensure external URLs render correctly, while providing a 
 * robust fallback mechanism for broken links.
 */
const ProductImage: React.FC<ProductImageProps> = ({ 
  src, 
  alt, 
  className, 
  fallbackSrc = 'https://via.placeholder.com/600x600?text=No+Image+Available',
  ...props 
}) => {
  const [imgSrc, setImgSrc] = useState(src);

  // Sync internal state if src prop changes externally
  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  const handleError = () => {
    if (imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <img
      {...props}
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
    />
  );
};

export default ProductImage;
