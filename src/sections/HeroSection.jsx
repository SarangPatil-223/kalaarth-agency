import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ArrowDown, MessageCircle, X, Film, Sparkles } from 'lucide-react';
import KalaarthWordmark from '../components/KalaarthWordmark';
import LinocutCamera from '../components/LinocutCamera';
import MagneticButton from '../components/MagneticButton';
import SmartVideo from '../components/SmartVideo';
import { siteConfig } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ ready }) {
  const sectionRef = useRef(null);
  const camRef = useRef(null);
  const float1Ref = useRef(null);
  const float2Ref = useRef(null);
  const showreelBoxRef = useRef(null);
  const counterRefs = useRef([]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Camera entrance from bottom-left
      if (camRef.current) {
        gsap.fromTo(
          camRef.current,
          { x: -70, y: 70, rotation: -18, opacity: 0 },
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            duration: 1.05,
            delay: 1.25,
            ease: 'power3.out',
          }
        );

        // Scroll parallax on camera
        gsap.to(camRef.current, {
          yPercent: -14,
          rotation: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Floating film motifs
      if (float1Ref.current) {
        gsap.to(float1Ref.current, {
          y: -55,
          rotation: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (float2Ref.current) {
        gsap.to(float2Ref.current, {
          y: 45,
          rotation: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Counter animations on trust strip
      counterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const targetVal = siteConfig.hero.trustStats[idx].value;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetVal,
          duration: 1.4,
          delay: 1.35,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(obj.val);
          },
        });
      });
    }, sectionRef);

    // Mobile device orientation tilt for the linocut camera (with graceful fallback)
    const onOrientation = (e) => {
      if (!camRef.current || e.gamma == null || e.beta == null) return;
      const tiltX = Math.max(-12, Math.min(12, e.gamma * 0.35));
      const tiltY = Math.max(-10, Math.min(10, (e.beta - 45) * 0.2));
      gsap.to(camRef.current, {
        x: tiltX,
        y: tiltY,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    window.addEventListener('deviceorientation', onOrientation, { passive: true });
    return () => {
      window.removeEventListener('deviceorientation', onOrientation);
      ctx.revert();
    };
  }, []);

  const handleOpenShowreel = () => {
    trackEvent('showreel_open', { source: 'hero' });
    setModalOpen(true);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-dvh-hero overflow-hidden pt-5 pb-16 sm:pt-8 sm:pb-20 px-4 sm:px-6"
    >
      {/* Floating Parallax Film Strips & Motifs */}
      <div
        ref={float1Ref}
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex items-center gap-2 absolute top-14 right-8 px-3 py-1.5 bg-[#2A2A2A] text-[#F0928F] border-2 border-[#2A2A2A] rounded-md shadow-[3px_3px_0_#6B4A45] text-xs font-mono uppercase tracking-widest rotate-6"
      >
        <Film className="w-3.5 h-3.5" />
        <span>24FPS • 4K RAW</span>
      </div>

      <div
        ref={float2Ref}
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center gap-1.5 absolute bottom-24 right-[44%] px-3 py-1 bg-[#F4EDE0] text-[#2A2A2A] border-2 border-[#2A2A2A] rounded-full text-xs font-display tracking-widest -rotate-6"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#B07A7A]" />
        <span>LIGHTS. CAMERA. GROWTH.</span>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
        {/* Left Column: Wordmark + Headline + CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EDE0] border-2 border-[#2A2A2A] text-xs font-mono uppercase tracking-wider text-[#6B4A45] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F0928F] animate-pulse" />
            <span>{siteConfig.brand.tagline}</span>
          </div>

          <KalaarthWordmark size="lg" showSubline className="mb-4" />

          <h1 className="font-display text-[2.65rem] sm:text-6xl md:text-7xl leading-[0.92] uppercase text-[#2A2A2A] tracking-tight">
            We turn brands into stories people{' '}
            <span className="inline-block bg-[#F0928F] px-2 border-2 border-[#2A2A2A] shadow-[3px_3px_0_#2A2A2A] -rotate-1">
              can&apos;t scroll past.
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg font-medium text-[#2A2A2A]/90 max-w-xl">
            {siteConfig.hero.subtext}
          </p>
          <p className="mt-1 font-devanagari text-lg sm:text-xl text-[#6B4A45] font-bold">
            &ldquo;{siteConfig.brand.hindiLine}&rdquo;
          </p>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-col sm:flex-row w-full sm:w-auto gap-3">
            <MagneticButton
              onClick={() =>
                openWhatsApp({
                  source: 'hero_primary_whatsapp',
                  message:
                    'Hi Kalaarth! I want a free creative consultation to scale my brand content.',
                })
              }
              className="bg-[#F0928F] text-[#2A2A2A] px-6 py-3.5 rounded-xl text-xl w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Get a Free Consultation → WhatsApp</span>
            </MagneticButton>

            <MagneticButton
              href="#portfolio"
              className="bg-[#F4EDE0] text-[#2A2A2A] px-6 py-3.5 rounded-xl text-xl w-full sm:w-auto"
            >
              <span>Watch Our Work</span>
              <ArrowDown className="w-5 h-5" />
            </MagneticButton>
          </div>

          {/* Animated Trust Strip */}
          <div className="mt-7 w-full sm:w-auto grid grid-cols-3 gap-2 sm:gap-4 bg-[#F4EDE0] border-2 border-[#2A2A2A] shadow-[4px_4px_0_#2A2A2A] rounded-xl p-3 sm:px-5 sm:py-3.5">
            {siteConfig.hero.trustStats.map((stat, i) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="font-display text-2xl sm:text-3xl leading-none text-[#2A2A2A]">
                  <span ref={(el) => (counterRefs.current[i] = el)}>{stat.value}</span>
                  <span className="text-[#B07A7A]">{stat.suffix}</span>
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[#6B4A45] leading-tight mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Showreel Rough-Edged Frame + Linocut Camera */}
        <div className="lg:col-span-5 relative flex flex-col items-center">
          {/* Showreel Frame */}
          <div
            ref={showreelBoxRef}
            className="w-full max-w-md bg-[#2A2A2A] p-2.5 sm:p-3 rounded-2xl border-2 border-[#2A2A2A] shadow-[6px_6px_0_#6B4A45] relative z-20"
          >
            <div className="flex items-center justify-between text-[11px] font-mono text-[#D9CFBB] pb-2 px-1">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#F0928F]" />
                REEL_PREVIEW_2026.MOV
              </span>
              <span className="text-[#F0928F]">FULL VAULT ON WA</span>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden bg-[#1D1B1A] border border-[#F4EDE0]/20">
              <div className="w-full h-full rough-frame">
                <SmartVideo
                  src={siteConfig.brand.showreelVideo}
                  mp4Src={siteConfig.brand.showreelVideoMp4}
                  poster={siteConfig.brand.showreelPoster}
                  className="w-full h-full object-cover"
                  ariaLabel="Kalaarth agency looping showreel"
                />
              </div>

              <button
                type="button"
                onClick={handleOpenShowreel}
                className="ink-btn tap-ripple absolute bottom-3 right-3 z-30 bg-[#F0928F] text-[#2A2A2A] px-3.5 py-2 rounded-lg font-display text-base tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>▶ Play Showreel</span>
              </button>
            </div>
          </div>

          {/* Linocut Camera entering from bottom-left */}
          <div
            ref={camRef}
            className="w-52 sm:w-64 md:w-72 -mt-6 sm:-mt-8 self-start -ml-2 sm:-ml-8 z-10 pointer-events-none select-none"
          >
            <LinocutCamera className="w-full h-auto drop-shadow-[4px_6px_0_rgba(42,42,42,0.35)]" />
          </div>
        </div>
      </div>

      {/* Fullscreen Showreel Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kalaarth Showreel Player"
          className="fixed inset-0 z-[90] bg-[#2A2A2A]/95 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-4xl bg-[#2A2A2A] border-2 border-[#F0928F] rounded-2xl p-3 sm:p-5 shadow-[6px_6px_0_#F0928F]">
            <div className="flex items-center justify-between mb-3">
              <span className="font-display text-xl sm:text-2xl text-[#F4EDE0] tracking-wider">
                कलार्थ — AGENCY SHOWREEL 2026
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close showreel modal"
                className="w-11 h-11 rounded-lg bg-[#F0928F] text-[#2A2A2A] border-2 border-[#2A2A2A] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
              <SmartVideo
                src={siteConfig.brand.showreelVideo}
                mp4Src={siteConfig.brand.showreelVideoMp4}
                poster={siteConfig.brand.showreelPoster}
                controls
                muted={false}
                autoPlayInView
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#D9CFBB]">
                Preview cut — message us on WhatsApp to get private links to our full artist reels, brand films &amp; recent studio edits.
              </p>
              <MagneticButton
                onClick={() =>
                  openWhatsApp({
                    source: 'showreel_modal_cta',
                    message:
                      'Hi Kalaarth! I saw your preview reel and would love to see more of your work, artist projects & recent edits.',
                  })
                }
                className="bg-[#F0928F] text-[#2A2A2A] px-5 py-2.5 rounded-lg text-lg w-full sm:w-auto shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>View Full Work on WhatsApp</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
