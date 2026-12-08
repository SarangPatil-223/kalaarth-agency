import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Film-countdown (3-2-1) + camera-shutter reveal preloader (max ~1.7s).
 * Respects prefers-reduced-motion.
 */
export default function Preloader({ onComplete }) {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(3);
  const wrapRef = useRef(null);
  const topLeafRef = useRef(null);
  const bottomLeafRef = useRef(null);
  const wordmarkRef = useRef(null);
  const ringRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDone(true);
      onCompleteRef.current?.();
      return;
    }

    if (!wrapRef.current) return;

    const t1 = setTimeout(() => setCount(2), 340);
    const t2 = setTimeout(() => setCount(1), 680);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onCompleteRef.current?.();
        },
      });

      tl.to(ringRef.current, {
        rotation: 360,
        duration: 1.0,
        ease: 'power2.inOut',
      })
        .fromTo(
          wordmarkRef.current,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.5, ease: 'power3.out' },
          0.35
        )
        .to(
          [ringRef.current, wordmarkRef.current],
          { opacity: 0, scale: 0.94, duration: 0.22, ease: 'power2.in' },
          1.12
        )
        .to(
          topLeafRef.current,
          { yPercent: -102, duration: 0.45, ease: 'power4.inOut' },
          1.25
        )
        .to(
          bottomLeafRef.current,
          { yPercent: 102, duration: 0.45, ease: 'power4.inOut' },
          1.25
        );
    }, wrapRef);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      ctx.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden"
    >
      {/* Top & Bottom Shutter Blades */}
      <div
        ref={topLeafRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#2A2A2A] border-b-2 border-[#F0928F]"
      />
      <div
        ref={bottomLeafRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#2A2A2A] border-t-2 border-[#F0928F]"
      />

      {/* Film Countdown Center */}
      <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
        <div
          ref={ringRef}
          className="w-20 h-20 rounded-full border-4 border-dashed border-[#F0928F] flex items-center justify-center relative"
        >
          <span className="font-display text-4xl text-[#F4EDE0] leading-none">{count}</span>
        </div>

        <div ref={wordmarkRef} className="font-devanagari text-5xl sm:text-6xl font-bold text-[#F0928F]">
          ~ कलार्थ
        </div>
        <p className="font-display text-xs tracking-[0.25em] text-[#D9CFBB] uppercase">
          ROLL CAMERA • FRAME READY
        </p>
      </div>
    </div>
  );
}
