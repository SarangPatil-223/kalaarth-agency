import { siteConfig } from '../data/site';

export default function MarqueeStrip({
  items = siteConfig.marqueeItems,
  dark = true,
  className = '',
}) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y-2 border-[#2A2A2A] py-2.5 select-none ${
        dark ? 'bg-[#2A2A2A] text-[#F4EDE0]' : 'bg-[#F0928F] text-[#2A2A2A]'
      } ${className}`}
    >
      <div className="animate-marquee flex items-center gap-6 whitespace-nowrap">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="font-display text-xl sm:text-2xl tracking-[0.14em] inline-flex items-center gap-6"
          >
            <span>{label}</span>
            <span className={dark ? 'text-[#F0928F]' : 'text-[#2A2A2A]'}>•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
