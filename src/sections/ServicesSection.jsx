import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Smartphone,
  Film,
  Camera,
  Scissors,
  CalendarDays,
  Palette,
  TrendingUp,
  Globe,
  Compass,
  Mic,
  Users,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  Smartphone,
  Film,
  Camera,
  Scissors,
  CalendarDays,
  Palette,
  TrendingUp,
  Globe,
  Compass,
  Mic,
  Users,
  Sparkles,
};

const SERVICE_MAP_TO_FORM = {
  reels: 'Reels',
  cinematography: 'Film',
  product: 'Product Shoot',
  post: 'Reels',
  social: 'Full Package',
  design: 'Design',
  ads: 'Ads',
  seo: 'SEO',
  drone: 'Film',
  podcast: 'Film',
  ugc: 'Ads',
  ai: 'Design',
};

export default function ServicesSection({ onSelectService }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      cardsRef.current.forEach((card, idx) => {
        if (!card || idx === cardsRef.current.length - 1) return;
        const nextCard = cardsRef.current[idx + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.96,
          opacity: 0.88,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 75%',
            end: 'top 25%',
            scrub: true,
          },
        });
      });
    });

    // Subtle mobile & desktop card entrance
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleQuote = (serviceId) => {
    const mapped = SERVICE_MAP_TO_FORM[serviceId] || 'Full Package';
    onSelectService?.(mapped);
    const el = document.getElementById('inquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#D9CFBB] relative"
    >
      <div className="max-w-5xl mx-auto">
        <ClapperboardTitle
          sceneNumber="SCENE 02"
          take="12 CAPABILITIES"
          kicker="FULL-STACK STUDIO"
          title="What We Do"
          subtitle="Everything your brand needs from first script to scaled Meta ROAS—crafted in-house with linocut precision."
        />

        {/* Stacked Cards Container */}
        <div className="space-y-4 sm:space-y-5 relative">
          {siteConfig.services.map((service, index) => {
            const Icon = ICONS[service.icon] || Film;
            const topOffset = 68 + Math.min(index, 6) * 8;

            return (
              <article
                key={service.id}
                ref={(el) => (cardsRef.current[index] = el)}
                style={{ top: `${topOffset}px` }}
                className="md:sticky ink-card ink-card-hover halftone-surface bg-[#F4EDE0] rounded-2xl p-4 sm:p-6 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 will-change-transform"
              >
                <div className="flex items-start gap-3.5 sm:gap-5 flex-1">
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 border-[#2A2A2A] shadow-[2px_2px_0_#2A2A2A] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: service.accent }}
                  >
                    <Icon className="w-6 h-6 text-[#2A2A2A]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#2A2A2A] text-[#F0928F] rounded">
                        {service.number}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B4A45]">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl text-[#2A2A2A] leading-tight uppercase">
                      {service.title}
                    </h3>

                    <p className="mt-1.5 text-sm sm:text-base text-[#2A2A2A]/85 leading-relaxed">
                      {service.pitch}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#D9CFBB] border border-[#2A2A2A]/30 text-[#2A2A2A]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="sm:self-center shrink-0">
                  <MagneticButton
                    onClick={() => handleQuote(service.id)}
                    className="w-full sm:w-auto bg-[#F0928F] text-[#2A2A2A] px-4 py-2.5 rounded-xl text-lg"
                  >
                    <span>Get a Quote</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </article>
            );
          })}
        </div>

        {/* Section Ending CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#2A2A2A] text-[#F4EDE0] border-2 border-[#2A2A2A] shadow-[4px_4px_0_#B07A7A] rounded-2xl p-5 sm:p-6">
          <div>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-[#F0928F]">
              NOT SURE WHICH MIX FITS YOUR BRAND?
            </p>
            <p className="text-sm text-[#D9CFBB]">
              Tell us your monthly goal—we&apos;ll send a custom shoot + edit roadmap in 15 mins.
            </p>
          </div>
          <MagneticButton
            onClick={() => handleQuote('social')}
            className="bg-[#F0928F] text-[#2A2A2A] px-5 py-3 rounded-xl text-lg w-full sm:w-auto shrink-0"
          >
            <span>Build Custom Plan</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
