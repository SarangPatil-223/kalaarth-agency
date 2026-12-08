import { useEffect, useRef } from 'react';

/**
 * Viewport-aware, iOS-safe muted looping video player.
 * Uses IntersectionObserver to play only when visible, with poster fallback.
 */
export default function SmartVideo({
  src,
  mp4Src,
  poster,
  className = '',
  autoPlayInView = true,
  controls = false,
  muted = true,
  loop = true,
  ariaLabel = 'Kalaarth creative video showcase',
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !autoPlayInView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!el) return;
        if (entry.isIntersecting) {
          const playPromise = el.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        } else {
          el.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [autoPlayInView]);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster}
      playsInline
      muted={muted}
      loop={loop}
      controls={controls}
      preload="metadata"
      aria-label={ariaLabel}
    >
      {src && <source src={src} type="video/webm" />}
      {mp4Src && <source src={mp4Src} type="video/mp4" />}
    </video>
  );
}
