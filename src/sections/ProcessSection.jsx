import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: true,
            },
          }
        );
      }

      const validSteps = stepsRef.current.filter(Boolean);
      if (validSteps.length) {
        gsap.fromTo(
          validSteps,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#2A2A2A] text-[#F4EDE0] relative overflow-hidden"
    >
      {/* Top & Bottom 35mm Film Sprockets */}
      <div aria-hidden="true" className="h-3 w-full film-sprocket-bar opacity-25 mb-8" />

      <div className="max-w-7xl mx-auto">
        <ClapperboardTitle
          light
          sceneNumber="SCENE 06"
          take="WORKFLOW"
          kicker="ROLL CAMERA"
          title="From Idea to Impact"
          subtitle="A zero-chaos 6-frame pipeline built so you approve scripts in minutes and launch winning content every week."
        />

        {/* Progress Track Line (Desktop) */}
        <div className="hidden lg:block relative h-1.5 bg-[#F4EDE0]/15 rounded-full mb-8 overflow-hidden">
          <div ref={lineRef} className="h-full bg-[#F0928F] w-full" />
        </div>

        {/* 6 Film-Strip Frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {siteConfig.processSteps.map((step, i) => (
            <div
              key={step.frame}
              ref={(el) => (stepsRef.current[i] = el)}
              className="bg-[#363332] border-2 border-[#F4EDE0]/30 hover:border-[#F0928F] rounded-2xl p-4 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="px-2 py-0.5 rounded bg-[#F0928F] text-[#2A2A2A] font-bold">
                    {step.frame}
                  </span>
                  <span className="text-[#D9CFBB]/75">{step.micro}</span>
                </div>
                <h3 className="font-display text-2xl text-[#F4EDE0] leading-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#D9CFBB] leading-relaxed">
                  {step.detail}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-[#F4EDE0]/15 flex items-center justify-between text-[10px] font-mono text-[#F0928F]">
                <span>KALAARTH 35MM</span>
                <span>→ 0{i + 1}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <MagneticButton
            href="#inquiry"
            className="bg-[#F0928F] text-[#2A2A2A] px-6 py-3.5 rounded-xl text-xl"
          >
            <span>Start Frame 01 — Book Concept Call</span>
            <ArrowRight className="w-5 h-5" />
          </MagneticButton>
        </div>
      </div>

      <div aria-hidden="true" className="h-3 w-full film-sprocket-bar opacity-25 mt-12" />
    </section>
  );
}
