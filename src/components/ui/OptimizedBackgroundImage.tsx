'use client';

import { useEffect, useRef, useState } from 'react';

interface OptimizedBackgroundImageProps {
  src: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  onLoad?: () => void;
}

/**
 * Optimized background image component with lazy loading
 * Uses Intersection Observer for performance
 */
export default function OptimizedBackgroundImage({
  src,
  alt = '',
  className = '',
  priority = false,
  onLoad,
}: OptimizedBackgroundImageProps) {
  const [isLoaded, setIsLoaded] = useState(priority);
  const [isInView, setIsInView] = useState(priority);
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (priority) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [priority]);

  useEffect(() => {
    if (isInView && imgRef.current) {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setIsLoaded(true);
        onLoad?.();
      };
    }
  }, [isInView, src, onLoad]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${className}`}
      style={{
        backgroundImage: isLoaded ? `url('${src}')` : undefined,
        backgroundColor: isLoaded ? 'transparent' : '#f1f5f9', // Placeholder color
      }}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
    >
      {/* Preload image */}
      {isInView && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className="hidden"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      )}
    </div>
  );
}
