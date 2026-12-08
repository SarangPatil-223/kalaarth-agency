import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Heart,
  MessageCircle,
  Share2,
  Music2,
  Play,
  VolumeX,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Sparkles,
} from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import SmartVideo from '../components/SmartVideo';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function MockupShowcaseSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [zoomedProduct, setZoomedProduct] = useState(null);
  const [thumbMode, setThumbMode] = useState('after');

  const devices = siteConfig.mockupDevices;
  const active = devices[activeIdx];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Pinned scene transition on desktop/tablet
    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 10%',
        end: '+=1600',
        pin: stageRef.current,
        scrub: 0.4,
        onUpdate: (self) => {
          const next = Math.min(
            devices.length - 1,
            Math.floor(self.progress * devices.length)
          );
          setActiveIdx(next);
        },
      });
    });

    return () => mm.revert();
  }, [devices.length]);

  const feedSlides = devices[3].slides || [];

  return (
    <section
      id="mockups"
      ref={sectionRef}
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#2A2A2A] text-[#F4EDE0] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <ClapperboardTitle
          light
          sceneNumber="SCENE 03"
          take="MULTI-SCREEN"
          kicker="NATIVE FORMATS"
          title="See Your Brand Everywhere"
          subtitle="From 9:16 Reels and YouTube Shorts to 16:9 brand films, product packshots, billboards, and high-CTR thumbnails."
        />

        <div ref={stageRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Device Selector Pills + Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
              {devices.map((d, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`min-h-[44px] shrink-0 text-left px-4 py-3 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-[#F0928F] text-[#2A2A2A] border-[#F4EDE0] shadow-[4px_4px_0_#F4EDE0]'
                        : 'bg-[#363332] text-[#D9CFBB] border-[#F4EDE0]/20 hover:border-[#F0928F]'
                    }`}
                  >
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest opacity-80">
                        {d.badge} • {d.device}
                      </div>
                      <div className="font-display text-xl sm:text-2xl leading-none mt-0.5">
                        {d.title}
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Caption Card */}
            <div className="bg-[#363332] border-2 border-[#F0928F]/60 rounded-2xl p-4 sm:p-5">
              <div className="inline-block px-2.5 py-0.5 rounded bg-[#F0928F] text-[#2A2A2A] font-mono text-xs font-bold mb-2">
                {active.badge}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EDE0]">
                {active.title}
              </h3>
              <p className="text-sm text-[#D9CFBB] mt-1">{active.caption}</p>
            </div>
          </div>

          {/* Interactive 3D Device Stage */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center perspective-[1200px]">
            {/* 1. iPhone Reel Mockup */}
            {active.id === 'iphone-reel' && (
              <div className="w-[270px] sm:w-[300px] bg-[#161514] rounded-[40px] p-3 border-[4px] border-[#F0928F] shadow-[10px_10px_0_#000] transition-transform duration-500 lg:hover:rotate-y-6">
                <div className="w-24 h-5 bg-[#000] rounded-full mx-auto mb-2" />
                <div className="relative aspect-[9/16] rounded-[28px] overflow-hidden bg-black">
                  <SmartVideo
                    src={active.video}
                    mp4Src={active.videoMp4}
                    poster={active.poster}
                    className="w-full h-full object-cover"
                  />
                  {/* Fake Instagram Reels UI */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-white">
                    <span className="px-2 py-0.5 rounded bg-black/50 backdrop-blur-sm">
                      Reels • 9:16
                    </span>
                    <VolumeX className="w-4 h-4" />
                  </div>

                  <div className="absolute right-2.5 bottom-16 flex flex-col items-center gap-3 text-white text-[11px]">
                    <div className="flex flex-col items-center">
                      <Heart className="w-5 h-5 fill-[#F0928F] text-[#F0928F]" />
                      <span>{active.likes}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <MessageCircle className="w-5 h-5" />
                      <span>{active.comments}</span>
                    </div>
                    <Share2 className="w-5 h-5" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent pt-8 pb-3 px-3 pr-12 text-white">
                    <div className="font-bold text-xs">{active.handle}</div>
                    <div className="flex items-center gap-1.5 text-[10px] text-[#F0928F] mt-1 truncate">
                      <Music2 className="w-3 h-3 shrink-0" />
                      <span className="truncate">{active.audio}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Android YouTube Shorts Mockup */}
            {active.id === 'android-short' && (
              <div className="w-[270px] sm:w-[300px] bg-[#1E1D1C] rounded-[28px] p-2.5 border-[3px] border-[#D9CFBB] shadow-[10px_10px_0_#000]">
                <div className="w-3 h-3 bg-[#000] rounded-full mx-auto mb-2" />
                <div className="relative aspect-[9/16] rounded-[20px] overflow-hidden bg-black">
                  <SmartVideo
                    src={active.video}
                    mp4Src={active.videoMp4}
                    poster={active.poster}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#F0928F] text-[#2A2A2A] font-mono text-[11px] font-bold">
                    Shorts • 9:16
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 bg-black/65 backdrop-blur-sm rounded-xl p-2.5 text-white">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold">{active.handle}</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#F0928F] text-[#2A2A2A] font-bold text-[10px]">
                        Shop Now
                      </span>
                    </div>
                    <p className="text-[11px] text-[#D9CFBB] mt-1">{active.audio}</p>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Laptop YouTube 16:9 Mockup */}
            {active.id === 'laptop-youtube' && (
              <div className="w-full max-w-xl">
                <div className="bg-[#181716] rounded-t-2xl p-3 border-2 border-[#F4EDE0]/40 shadow-[8px_8px_0_#000]">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F0928F]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D9CFBB]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6B4A45]" />
                    <span className="ml-2 text-[11px] font-mono text-[#D9CFBB]">
                      YouTube • 16:9 Brand Film
                    </span>
                  </div>
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
                    <SmartVideo
                      src={active.video}
                      mp4Src={active.videoMp4}
                      poster={active.poster}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-3">
                      <div className="h-1 w-full bg-white/25 rounded overflow-hidden mb-2">
                        <div className="h-full w-2/3 bg-[#F0928F]" />
                      </div>
                      <div className="flex items-center justify-between text-xs text-white">
                        <div className="flex items-center gap-2">
                          <Play className="w-4 h-4 fill-current text-[#F0928F]" />
                          <span className="font-bold">{active.handle}</span>
                        </div>
                        <span className="font-mono text-[11px] text-[#D9CFBB]">
                          {active.views}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-4 bg-[#D9CFBB] rounded-b-xl mx-4 border-x-2 border-b-2 border-[#2A2A2A]" />
              </div>
            )}

            {/* 4. Swipeable IG Feed / Packaging Carousel (4:5 & 1:1) */}
            {active.id === 'feed-carousel' && (
              <div className="w-full max-w-md bg-[#F4EDE0] text-[#2A2A2A] rounded-2xl border-2 border-[#F0928F] p-4 shadow-[8px_8px_0_#000]">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold">{active.handle}</span>
                  <span className="px-2 py-0.5 rounded bg-[#2A2A2A] text-[#F0928F] font-mono text-[11px]">
                    Feed • 4:5 / 1:1 ({carouselIdx + 1}/{feedSlides.length})
                  </span>
                </div>
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden border-2 border-[#2A2A2A]">
                  <img
                    src={feedSlides[carouselIdx]?.poster}
                    alt={feedSlides[carouselIdx]?.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={() =>
                      setCarouselIdx((c) => (c - 1 + feedSlides.length) % feedSlides.length)
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#2A2A2A]/85 text-[#F4EDE0] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={() => setCarouselIdx((c) => (c + 1) % feedSlides.length)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#2A2A2A]/85 text-[#F4EDE0] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 left-3 right-3 bg-[#F4EDE0]/95 border-2 border-[#2A2A2A] rounded-lg p-2.5 flex items-center justify-between">
                    <span className="font-display text-lg">{feedSlides[carouselIdx]?.title}</span>
                    <span className="font-mono text-xs font-bold text-[#B07A7A]">
                      {feedSlides[carouselIdx]?.stat}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Cinema / TV 21:9 Screen Mockup */}
            {active.id === 'cinema-tv' && (
              <div className="w-full max-w-2xl">
                <div className="bg-[#141414] rounded-xl p-3 border-2 border-[#F0928F] shadow-[8px_8px_0_#000]">
                  <div className="relative aspect-[21/9] rounded overflow-hidden bg-black">
                    <SmartVideo
                      src={active.video}
                      mp4Src={active.videoMp4}
                      poster={active.poster}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2.5 left-3 px-2 py-0.5 rounded bg-[#F0928F] text-[#2A2A2A] font-mono text-[11px] font-bold">
                      Cinema • 21:9 Anamorphic
                    </div>
                    <Maximize2 className="absolute bottom-2.5 right-3 w-4 h-4 text-white/80" />
                  </div>
                </div>
                <div className="w-24 h-3 bg-[#F0928F] mx-auto rounded-b border-x-2 border-b-2 border-[#2A2A2A]" />
              </div>
            )}
          </div>
        </div>

        {/* Product Photography Zoom Grid + YouTube Thumbnail Before/After */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Product Grid */}
          <div className="lg:col-span-7 bg-[#363332] border-2 border-[#F4EDE0]/25 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="font-mono text-xs text-[#F0928F] uppercase tracking-widest">
                  PACKSHOTS • PACKAGING • BILLBOARDS
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F4EDE0]">
                  Design &amp; Product Studio (Tap to Zoom)
                </h3>
              </div>
              <ZoomIn className="w-5 h-5 text-[#F0928F]" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  title: 'Terracotta Serum',
                  tag: 'Packshot',
                  img: '/assets/img/poster-skincare.svg',
                },
                {
                  title: 'Bombay Tin Box',
                  tag: 'Packaging',
                  img: '/assets/img/poster-coffee.svg',
                },
                {
                  title: 'Kesar Billboard',
                  tag: 'OOH Poster',
                  img: '/assets/img/poster-chai.svg',
                },
              ].map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setZoomedProduct(item)}
                  className="group relative aspect-square rounded-xl overflow-hidden border-2 border-[#2A2A2A] bg-[#2A2A2A] cursor-pointer text-left"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-2">
                    <div className="text-[10px] font-mono text-[#F0928F]">{item.tag}</div>
                    <div className="text-xs font-bold text-white truncate">{item.title}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* YouTube Thumbnail Before / After Toggle */}
          <div className="lg:col-span-5 bg-[#363332] border-2 border-[#F4EDE0]/25 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs text-[#F0928F] uppercase tracking-widest">
                  THUMBNAIL CTR BOOST
                </span>
                <div className="inline-flex rounded-lg border border-[#F4EDE0]/30 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setThumbMode('before')}
                    className={`px-3 py-1 text-xs font-mono cursor-pointer ${
                      thumbMode === 'before'
                        ? 'bg-[#F4EDE0] text-[#2A2A2A] font-bold'
                        : 'text-[#D9CFBB]'
                    }`}
                  >
                    Raw Frame
                  </button>
                  <button
                    type="button"
                    onClick={() => setThumbMode('after')}
                    className={`px-3 py-1 text-xs font-mono cursor-pointer ${
                      thumbMode === 'after'
                        ? 'bg-[#F0928F] text-[#2A2A2A] font-bold'
                        : 'text-[#D9CFBB]'
                    }`}
                  >
                    Kalaarth CTR
                  </button>
                </div>
              </div>

              <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-[#2A2A2A]">
                <img
                  src={
                    thumbMode === 'after'
                      ? '/assets/img/ba-footage-after.svg'
                      : '/assets/img/ba-footage-before.svg'
                  }
                  alt="YouTube Thumbnail Before and After"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded bg-[#2A2A2A]/90 text-[#F0928F] font-mono text-xs font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{thumbMode === 'after' ? '9.8% CTR' : '2.1% CTR'}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#D9CFBB]">
                Interactive format previews — message us on WhatsApp to unlock full-HD brand &amp; artist portfolios.
              </p>
              <MagneticButton
                onClick={() =>
                  openWhatsApp({
                    source: 'mockup_showcase_cta',
                    message:
                      'Hi Kalaarth! Please share more examples of your Reels, artist work, and brand mockups.',
                  })
                }
                className="bg-[#F0928F] text-[#2A2A2A] px-4 py-2 rounded-lg text-base shrink-0"
              >
                <span>See Artist &amp; Brand Vault</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Product Zoom Lightbox */}
      {zoomedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedProduct(null)}
          className="fixed inset-0 z-[90] bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full bg-[#F4EDE0] text-[#2A2A2A] rounded-2xl border-2 border-[#F0928F] p-4"
          >
            <img
              src={zoomedProduct.img}
              alt={zoomedProduct.title}
              className="w-full rounded-xl border-2 border-[#2A2A2A]"
            />
            <div className="mt-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-[#6B4A45]">{zoomedProduct.tag}</span>
                <h4 className="font-display text-2xl">{zoomedProduct.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomedProduct(null)}
                className="px-4 py-2 min-h-[44px] rounded-lg bg-[#2A2A2A] text-[#F4EDE0] font-display text-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
