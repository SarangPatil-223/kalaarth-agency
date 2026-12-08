import { useState } from 'react';
import { Star, Play, X, Quote } from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import SmartVideo from '../components/SmartVideo';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';

export default function TestimonialsSection() {
  const [videoItem, setVideoItem] = useState(null);
  const logos = [...siteConfig.clientLogos, ...siteConfig.clientLogos];

  return (
    <section id="testimonials" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#D9CFBB] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <ClapperboardTitle
          sceneNumber="SCENE 09"
          take="CLIENT LOVE"
          kicker="TRUSTED ACROSS INDIA"
          title="Brands Who Rolled With Us"
          subtitle="D2C founders, marketing heads, and creators who swapped flaky freelancers for a single cohesive studio."
        />

        {/* Infinite Client Logo Marquee */}
        <div className="overflow-hidden border-2 border-[#2A2A2A] rounded-2xl bg-[#2A2A2A] py-3.5 mb-10 shadow-[4px_4px_0_#6B4A45]">
          <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
            {logos.map((logo, idx) => (
              <span
                key={`${logo}-${idx}`}
                className="font-display text-2xl sm:text-3xl tracking-[0.16em] text-[#D9CFBB] inline-flex items-center gap-8"
              >
                <span>{logo}</span>
                <span className="text-[#F0928F] text-lg">★</span>
              </span>
            ))}
          </div>
        </div>

        {/* Swipeable Testimonial Cards */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3">
          {siteConfig.testimonials.map((t) => (
            <article
              key={t.id}
              className="snap-start shrink-0 w-[84vw] sm:w-[340px] md:w-auto ink-card bg-[#F4EDE0] rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5 text-[#2A2A2A]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#F0928F] text-[#2A2A2A]"
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#2A2A2A] text-[#F0928F]">
                    {t.result}
                  </span>
                </div>

                <Quote className="w-5 h-5 text-[#B07A7A] mb-2" />
                <p className="text-sm text-[#2A2A2A] leading-relaxed">{t.quote}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#2A2A2A]/15 flex items-center justify-between gap-2">
                <div>
                  <div className="font-display text-xl text-[#2A2A2A] leading-none">
                    {t.name}
                  </div>
                  <div className="text-xs text-[#6B4A45] mt-0.5">{t.role}</div>
                </div>

                {t.hasVideo && (
                  <button
                    type="button"
                    onClick={() => setVideoItem(t)}
                    className="min-h-[44px] px-3 py-1.5 rounded-lg bg-[#F0928F] border-2 border-[#2A2A2A] font-display text-sm tracking-wider flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <MagneticButton
            onClick={() =>
              openWhatsApp({
                source: 'testimonials_cta',
                message: 'Hi Kalaarth! I’d love to see client references and book a slot.',
              })
            }
            className="bg-[#2A2A2A] text-[#F4EDE0] px-6 py-3 rounded-xl text-xl"
          >
            <span>Join 50+ Growing Brands</span>
          </MagneticButton>
        </div>
      </div>

      {/* Video Testimonial Modal */}
      {videoItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setVideoItem(null)}
          className="fixed inset-0 z-[95] bg-black/90 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-[#2A2A2A] border-2 border-[#F0928F] rounded-2xl p-4"
          >
            <div className="flex items-center justify-between mb-3 text-[#F4EDE0]">
              <div>
                <div className="font-display text-2xl leading-none">{videoItem.name}</div>
                <div className="text-xs text-[#D9CFBB]">{videoItem.role}</div>
              </div>
              <button
                type="button"
                onClick={() => setVideoItem(null)}
                aria-label="Close video testimonial"
                className="w-10 h-10 rounded-lg bg-[#F0928F] text-[#2A2A2A] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[9/16] rounded-xl overflow-hidden bg-black">
              <SmartVideo
                src={videoItem.video}
                poster={videoItem.videoPoster}
                controls
                muted={false}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
