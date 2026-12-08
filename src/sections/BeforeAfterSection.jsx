import { useRef, useState } from 'react';
import { MoveHorizontal, Sparkles } from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';

export default function BeforeAfterSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(52);
  const boxRef = useRef(null);
  const draggingRef = useRef(false);

  const item = siteConfig.beforeAfter[activeIdx];

  const updateFromClientX = (clientX) => {
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, pct)));
  };

  return (
    <section id="before-after" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F4EDE0] border-y-2 border-[#2A2A2A]">
      <div className="max-w-5xl mx-auto">
        <ClapperboardTitle
          sceneNumber="SCENE 05"
          take="POST-PRODUCTION"
          kicker="GRADE & RETOUCH"
          title="Before & After Magic"
          subtitle="Slide the handle to compare flat camera RAW footage & tabletop shots against Kalaarth's finished grade."
        />

        {/* Comparison Tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          {siteConfig.beforeAfter.map((entry, idx) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`min-h-[44px] px-4 py-2 rounded-xl border-2 border-[#2A2A2A] font-display text-lg tracking-wider cursor-pointer transition-all ${
                activeIdx === idx
                  ? 'bg-[#F0928F] text-[#2A2A2A] shadow-[3px_3px_0_#2A2A2A]'
                  : 'bg-[#D9CFBB] text-[#2A2A2A]'
              }`}
            >
              {idx === 0 ? '01. Color Grading' : '02. Product Retouching'}
            </button>
          ))}
        </div>

        {/* Interactive Drag Comparison Frame */}
        <div
          ref={boxRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden border-2 border-[#2A2A2A] shadow-[6px_6px_0_#2A2A2A] select-none touch-pan-y cursor-ew-resize bg-[#2A2A2A]"
        >
          {/* AFTER Image (Full Base) */}
          <img
            src={item.afterImage}
            alt={`${item.title} After`}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* BEFORE Image (Clipped to splitPct) */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src={item.beforeImage}
              alt={`${item.title} Before`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Corner Labels */}
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#2A2A2A]/90 text-[#F4EDE0] font-mono text-[11px] font-bold">
            {item.beforeLabel}
          </span>
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#F0928F] text-[#2A2A2A] border border-[#2A2A2A] font-mono text-[11px] font-bold">
            {item.afterLabel}
          </span>

          {/* Vertical Divider Line + Touch Handle */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-[#F0928F] pointer-events-none"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#F0928F] border-2 border-[#2A2A2A] shadow-[2px_2px_0_#2A2A2A] flex items-center justify-center text-[#2A2A2A]">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Accessible Range Fallback + Description */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl text-[#2A2A2A]">{item.title}</h3>
            <p className="text-sm text-[#6B4A45]">{item.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="ba-slider" className="sr-only">
              Adjust before and after split
            </label>
            <input
              id="ba-slider"
              type="range"
              min="8"
              max="92"
              value={Math.round(splitPct)}
              onChange={(e) => setSplitPct(Number(e.target.value))}
              className="w-28 accent-[#F0928F]"
            />
            <MagneticButton
              onClick={() =>
                openWhatsApp({
                  source: 'before_after_cta',
                  message: 'Hi Kalaarth! Can you send a free 10-second test grade/edit on our footage?',
                })
              }
              className="bg-[#F0928F] text-[#2A2A2A] px-4 py-2.5 rounded-xl text-lg shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Free Sample Edit</span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
