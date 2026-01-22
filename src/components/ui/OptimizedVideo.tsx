'use client';

import { useEffect, useRef, useState } from 'react';

interface OptimizedVideoProps {
  src: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  priority?: boolean;
  poster?: string;
  onLoad?: () => void;
}

/**
 * Optimized video component with lazy loading and performance optimizations
 */
export default function OptimizedVideo({
  src,
  className = '',
  autoPlay = false,
  muted = true,
  loop = false,
  playsInline = true,
  priority = false,
  poster,
  onLoad,
}: OptimizedVideoProps) {
  const [isInView, setIsInView] = useState(priority);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (priority) {
      setIsInView(true);
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            // Delay loading video until user is likely to see it
            setTimeout(() => {
              setShouldLoad(true);
            }, 300);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '100px', // Start loading 100px before entering viewport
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
    if (shouldLoad && videoRef.current && autoPlay) {
      videoRef.current.play().catch(() => {
        // Autoplay failed, user interaction required
      });
      onLoad?.();
    }
  }, [shouldLoad, autoPlay, onLoad]);

  if (!shouldLoad) {
    return (
      <div
        ref={containerRef}
        className={`absolute inset-0 w-full h-full object-cover ${className}`}
        style={{
          backgroundImage: poster ? `url('${poster}')` : undefined,
          backgroundColor: '#f1f5f9',
        }}
      />
    );
  }

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full">
      <video
        ref={videoRef}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline={playsInline}
        preload={priority ? 'auto' : 'metadata'}
        poster={poster}
        className={`absolute inset-0 w-full h-full object-cover ${className}`}
        aria-label="Background video"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
