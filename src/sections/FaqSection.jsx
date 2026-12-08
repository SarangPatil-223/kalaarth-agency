import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Plus, Minus } from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';

function FaqRow({ faq, isOpen, onToggle }) {
  const bodyRef = useRef(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (isOpen) {
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.32, ease: 'power2.out' }
      );
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.24, ease: 'power2.in' });
    }
  }, [isOpen]);

  return (
    <div className="ink-card bg-[#F4EDE0] rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full min-h-[56px] px-4 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
      >
        <span className="font-display text-xl sm:text-2xl text-[#2A2A2A] leading-tight">
          {faq.q}
        </span>
        <span className="w-9 h-9 rounded-lg border-2 border-[#2A2A2A] bg-[#F0928F] text-[#2A2A2A] flex items-center justify-center shrink-0">
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>

      <div ref={bodyRef} style={{ height: 0, opacity: 0 }} className="overflow-hidden">
        <p className="px-4 sm:px-6 pb-5 text-sm sm:text-base text-[#6B4A45] leading-relaxed border-t border-[#2A2A2A]/10 pt-3">
          {faq.a}
        </p>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#D9CFBB]">
      <div className="max-w-4xl mx-auto">
        <ClapperboardTitle
          sceneNumber="SCENE 10"
          take="Q & A"
          kicker="CLEAR ANSWERS"
          title="Frequently Asked"
          subtitle="Pricing, turnarounds, travel across India, revisions, and footage rights—answered upfront."
        />

        <div className="space-y-3.5">
          {siteConfig.faqs.map((faq, idx) => (
            <FaqRow
              key={faq.q}
              faq={faq}
              isOpen={openIdx === idx}
              onToggle={() => setOpenIdx(openIdx === idx ? -1 : idx)}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <MagneticButton
            onClick={() =>
              openWhatsApp({
                source: 'faq_cta',
                message: 'Hi Kalaarth! I have a quick question about shoots & pricing.',
              })
            }
            className="bg-[#F0928F] text-[#2A2A2A] px-6 py-3 rounded-xl text-xl"
          >
            <span>Still Got Questions? Chat Now</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
