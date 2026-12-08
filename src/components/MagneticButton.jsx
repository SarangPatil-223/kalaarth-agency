import { useRef } from 'react';
import gsap from 'gsap';

/**
 * Tactile button with GSAP magnetic pull on hover-capable desktops
 * and instant tap-ripple feedback on mobile touch screens.
 */
export default function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover)').matches) return;
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    gsap.to(el, { x, y, duration: 0.25, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.35, ease: 'elastic.out(1, 0.5)' });
  };

  const baseClass = `ink-btn tap-ripple inline-flex items-center justify-center gap-2 font-display tracking-wider uppercase cursor-pointer ${className}`;

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
        className={baseClass}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      className={baseClass}
    >
      {children}
    </button>
  );
}
