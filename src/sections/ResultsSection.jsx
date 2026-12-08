import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, TrendingUp, ArrowUpRight } from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function ResultsSection() {
  const sectionRef = useRef(null);
  const countRefs = useRef([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      countRefs.current.forEach((el, idx) => {
        if (!el) return;
        const target = siteConfig.resultsSection.counters[idx].value;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.v);
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="results" ref={sectionRef} className="py-16 sm:py-24 px-4 sm:px-6 bg-[#D9CFBB]">
      <div className="max-w-7xl mx-auto">
        <ClapperboardTitle
          sceneNumber="SCENE 07"
          take="ROI & METRICS"
          kicker="WHY KALAARTH"
          title="Results Brands Brag About"
          subtitle="Pretty frames alone don't pay the bills. Every shoot, cut, and design is engineered for reach, saves, leads, and ROAS."
        />

        {/* 4 Animated Metric Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-10">
          {siteConfig.resultsSection.counters.map((c, idx) => (
            <div
              key={c.label}
              className="ink-card bg-[#F4EDE0] rounded-2xl p-4 sm:p-6 text-center"
            >
              <div className="font-display text-4xl sm:text-5xl md:text-6xl text-[#2A2A2A] leading-none">
                <span ref={(el) => (countRefs.current[idx] = el)}>{c.value}</span>
                <span className="text-[#F0928F] drop-shadow-[1px_1px_0_#2A2A2A]">{c.suffix}</span>
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-medium text-[#6B4A45]">
                {c.label}
              </div>
            </div>
          ))}
        </div>

        {/* Before / After Case Study Mini Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {siteConfig.resultsSection.caseStudies.map((cs) => (
            <article
              key={cs.brand}
              className="ink-card bg-[#2A2A2A] text-[#F4EDE0] rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-[#D9CFBB]">{cs.niche}</span>
                  <span className="px-2.5 py-0.5 rounded bg-[#F0928F] text-[#2A2A2A] font-display text-base tracking-wide flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {cs.lift}
                  </span>
                </div>
                <h3 className="font-display text-3xl text-[#F4EDE0]">{cs.brand}</h3>
              </div>

              <div className="mt-4 space-y-2 text-xs sm:text-sm">
                <div className="p-2.5 rounded-lg bg-[#363332] border border-[#F4EDE0]/15">
                  <span className="font-mono text-[10px] text-[#D9CFBB]/70 block">BEFORE</span>
                  <span>{cs.before}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#F0928F]/15 border border-[#F0928F]">
                  <span className="font-mono text-[10px] text-[#F0928F] block">AFTER KALAARTH</span>
                  <span className="font-semibold text-[#F4EDE0]">{cs.after}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 6 Selling Points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {siteConfig.resultsSection.sellingPoints.map((pt) => (
            <div
              key={pt.title}
              className="bg-[#F4EDE0] border-2 border-[#2A2A2A] rounded-xl p-4 flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-[#B07A7A] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display text-xl text-[#2A2A2A] leading-none">{pt.title}</h4>
                <p className="text-xs sm:text-sm text-[#6B4A45] mt-1 leading-relaxed">{pt.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <MagneticButton
            onClick={() =>
              openWhatsApp({
                source: 'results_cta',
                message: 'Hi Kalaarth! Let’s discuss how we can scale our brand metrics.',
              })
            }
            className="bg-[#F0928F] text-[#2A2A2A] px-6 py-3.5 rounded-xl text-xl"
          >
            <span>Get a Free Content Audit</span>
            <ArrowUpRight className="w-5 h-5" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
