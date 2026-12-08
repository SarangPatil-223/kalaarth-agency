import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import SmartVideo from '../components/SmartVideo';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['All', 'Reels', 'Films', 'Product', 'Design', 'Ads'];

export default function PortfolioSection() {
  const [filter, setFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const touchStartX = useRef(null);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const items =
    filter === 'All'
      ? siteConfig.portfolio
      : siteConfig.portfolio.filter((p) => p.category === filter);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const distance = Math.max(0, track.scrollWidth - window.innerWidth + 120);
      if (distance <= 40) return;

      const tween = gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 6%',
          end: () => `+=${distance}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const cards = section.querySelectorAll('.portfolio-card');
            if (!cards.length) return;
            const vel = Math.max(-4, Math.min(4, self.getVelocity() / 450));
            gsap.to(cards, {
              skewX: vel,
              duration: 0.2,
              overwrite: 'auto',
            });
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [filter, items.length]);

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || lightboxIdx === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 45) {
      if (dx < 0) setLightboxIdx((i) => (i + 1) % items.length);
      else setLightboxIdx((i) => (i - 1 + items.length) % items.length);
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#D9CFBB] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <ClapperboardTitle
            sceneNumber="SCENE 04"
            take="SELECTED CUTS"
            kicker="PREVIEW ARCHIVE"
            title="Our Work"
            subtitle="Explore our format previews below. Because many artist & brand cuts are unreleased or NDA-protected, message us on WhatsApp to view our full private reel vault."
            className="mb-0"
          />

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-[44px] shrink-0 px-4 py-2 rounded-full border-2 border-[#2A2A2A] font-display text-lg tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-[#F0928F] text-[#2A2A2A] shadow-[3px_3px_0_#2A2A2A]'
                      : 'bg-[#F4EDE0] text-[#2A2A2A] hover:bg-[#B07A7A]/20'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Swipe on Mobile / Pinned Horizontal Track on Desktop */}
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar py-4"
        >
          {items.map((item, idx) => {
            const tiltClass = idx % 2 === 0 ? '-rotate-1' : 'rotate-1';
            const isHovered = hoveredId === item.id;

            return (
              <article
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`portfolio-card snap-start shrink-0 w-[82vw] sm:w-[330px] bg-[#F4EDE0] border-2 border-[#2A2A2A] shadow-[5px_5px_0_#2A2A2A] rounded-2xl p-3 pb-4 transition-transform duration-300 ${tiltClass} hover:rotate-0 halftone-surface`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="w-full text-left cursor-pointer focus:outline-none"
                >
                  {/* Polaroid / Film Frame Media */}
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#2A2A2A] border-2 border-[#2A2A2A]">
                    {isHovered ? (
                      <SmartVideo
                        src={item.video}
                        mp4Src={item.videoMp4}
                        poster={item.poster}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={item.poster}
                        alt={`${item.title} — ${item.brand}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    )}

                    {/* Top Format Stamp */}
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-[#2A2A2A]/90 text-[#F4EDE0] font-mono text-[11px]">
                      {item.format}
                    </span>

                    {/* Result Stat Badge */}
                    <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded bg-[#F0928F] text-[#2A2A2A] border border-[#2A2A2A] font-display text-base tracking-wide">
                      {item.stat}
                    </span>

                    <span className="absolute bottom-2.5 right-2.5 w-10 h-10 rounded-full bg-[#F4EDE0] border-2 border-[#2A2A2A] flex items-center justify-center text-[#2A2A2A]">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>

                  {/* Polaroid Bottom Caption */}
                  <div className="mt-3 px-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#6B4A45]">
                      <span>{item.brand}</span>
                      <span>{item.year}</span>
                    </div>
                    <h3 className="font-display text-2xl text-[#2A2A2A] leading-tight mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B4A45] mt-1">{item.metricDetail}</p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Section Ending CTA: Artist & Brand Full Archive via WhatsApp */}
        <div className="mt-8 bg-[#2A2A2A] text-[#F4EDE0] border-2 border-[#2A2A2A] shadow-[5px_5px_0_#6B4A45] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded bg-[#F0928F] text-[#2A2A2A] font-mono text-[11px] font-bold uppercase mb-2">
              PRIVATE ARTIST &amp; BRAND REEL VAULT
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-[#F4EDE0] leading-tight">
              WANT TO SEE WHAT WE&apos;VE MADE FOR ARTISTS &amp; BRANDS?
            </h3>
            <p className="text-xs sm:text-sm text-[#D9CFBB] mt-1 max-w-2xl">
              We keep our full music videos, artist promos, raw-to-graded reels, and client campaigns in a private Drive—tap WhatsApp and we&apos;ll send curated links in 2 minutes.
            </p>
          </div>
          <MagneticButton
            onClick={() =>
              openWhatsApp({
                source: 'portfolio_cta',
                message:
                  'Hi Kalaarth! I want to see more of your work—especially what you have made for artists, musicians & brands.',
              })
            }
            className="bg-[#F0928F] text-[#2A2A2A] px-5 py-3.5 rounded-xl text-lg w-full sm:w-auto shrink-0"
          >
            <span>Get Full Work Links on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>

      {/* Swipeable Fullscreen Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[95] bg-[#2A2A2A]/95 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div className="w-full max-w-2xl bg-[#F4EDE0] text-[#2A2A2A] border-2 border-[#F0928F] rounded-2xl p-4 sm:p-5 shadow-[6px_6px_0_#F0928F]">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div>
                <span className="font-mono text-xs text-[#6B4A45]">
                  {activeItem.brand} • {activeItem.format}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl leading-none">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close project lightbox"
                className="w-11 h-11 rounded-lg bg-[#2A2A2A] text-[#F4EDE0] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border-2 border-[#2A2A2A]">
              <SmartVideo
                key={activeItem.id}
                src={activeItem.video}
                mp4Src={activeItem.videoMp4}
                poster={activeItem.poster}
                controls
                muted={false}
                className="w-full h-full object-contain"
              />
            </div>

            <p className="mt-3 text-sm text-[#2A2A2A]/90">{activeItem.description}</p>
            <p className="mt-1.5 text-xs font-mono text-[#6B4A45]">
              Preview cut — ping us on WhatsApp to view our full artist collaborations &amp; client Drive archive.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxIdx((i) => (i - 1 + items.length) % items.length)}
                  aria-label="Previous project"
                  className="w-11 h-11 rounded-lg border-2 border-[#2A2A2A] bg-[#D9CFBB] flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((i) => (i + 1) % items.length)}
                  aria-label="Next project"
                  className="w-11 h-11 rounded-lg border-2 border-[#2A2A2A] bg-[#D9CFBB] flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="font-mono text-xs text-[#6B4A45] ml-1">
                  Swipe or tap arrows ({lightboxIdx + 1}/{items.length})
                </span>
              </div>

              <MagneticButton
                onClick={() =>
                  openWhatsApp({
                    source: 'portfolio_lightbox_cta',
                    message: `Hi Kalaarth! I saw "${activeItem.title}" and want to see more artist & brand work like this.`,
                  })
                }
                className="bg-[#F0928F] text-[#2A2A2A] px-4 py-2.5 rounded-xl text-lg w-full sm:w-auto"
              >
                <span>Get Full Artist/Client Reel on WA</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
