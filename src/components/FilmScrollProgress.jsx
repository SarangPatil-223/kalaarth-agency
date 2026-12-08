import { useEffect, useState } from 'react';

/**
 * Top scroll-progress indicator styled as a retro 35mm film strip.
 */
export default function FilmScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-2.5 bg-[#2A2A2A] border-b border-[#2A2A2A]"
    >
      <div
        className="h-full bg-[#F0928F] transition-[width] duration-75 relative overflow-hidden"
        style={{ width: `${progress}%` }}
      >
        <div className="film-sprocket-bar absolute inset-0 opacity-75" />
      </div>
    </div>
  );
}
