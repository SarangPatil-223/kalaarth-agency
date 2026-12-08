import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Film clapperboard section title that "claps" (snaps down with bounce) when entering viewport
 * and reveals the headline lines via clip-path slide-up.
 */
export default function ClapperboardTitle({
  sceneNumber = 'SCENE 01',
  take = 'TAKE 01',
  kicker,
  title,
  subtitle,
  light = false,
  className = '',
}) {
  const rootRef = useRef(null);
  const topArmRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        topArmRef.current,
        { rotation: -22, transformOrigin: 'left bottom' },
        {
          rotation: 0,
          duration: 0.55,
          ease: 'bounce.out',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        textRef.current,
        { y: 28, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const borderColor = light ? 'border-[#F4EDE0]' : 'border-[#2A2A2A]';
  const titleColor = light ? 'text-[#F4EDE0]' : 'text-[#2A2A2A]';
  const subColor = light ? 'text-[#D9CFBB]' : 'text-[#6B4A45]';

  return (
    <div ref={rootRef} className={`mb-8 sm:mb-12 ${className}`}>
      {/* Mini Clapperboard Badge */}
      <div className="inline-block mb-4">
        {/* Top Clapper Arm */}
        <div
          ref={topArmRef}
          className={`h-3.5 w-44 sm:w-52 rounded-t border-2 ${borderColor} overflow-hidden flex`}
          style={{
            backgroundImage:
              'repeating-linear-gradient(-55deg, #2A2A2A 0 10px, #F0928F 10px 20px)',
          }}
        />
        {/* Clapper Slate Base */}
        <div
          className={`px-3 py-1 bg-[#2A2A2A] text-[#F4EDE0] border-2 border-t-0 ${borderColor} rounded-b flex items-center justify-between gap-3 text-[11px] font-mono tracking-widest uppercase`}
        >
          <span className="text-[#F0928F] font-bold">{sceneNumber}</span>
          <span className="opacity-70">{take}</span>
          {kicker && <span className="hidden sm:inline opacity-80">• {kicker}</span>}
        </div>
      </div>

      <div ref={textRef}>
        <h2
          className={`font-display text-4xl sm:text-6xl md:text-7xl leading-[0.94] uppercase tracking-tight ${titleColor}`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-2.5 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed ${subColor}`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
