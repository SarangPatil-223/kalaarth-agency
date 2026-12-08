import { Check, MessageCircle, Sparkles } from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';

export default function PackagesSection() {
  return (
    <section id="packages" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F4EDE0] border-y-2 border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto">
        <ClapperboardTitle
          sceneNumber="SCENE 08"
          take="RETAINERS"
          kicker="TRANSPARENT PRICING"
          title="Monthly Content Packages"
          subtitle="Pick a content pod that fits your growth stage, or message us for a custom one-off shoot quote."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {siteConfig.packages.map((pkg) => {
            const isHighlight = pkg.highlight;
            return (
              <article
                key={pkg.id}
                className={`ink-card rounded-2xl p-6 flex flex-col justify-between relative ${
                  isHighlight
                    ? 'bg-[#2A2A2A] text-[#F4EDE0] shadow-[6px_6px_0_#F0928F]'
                    : 'bg-[#D9CFBB] text-[#2A2A2A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase ${
                        isHighlight
                          ? 'bg-[#F0928F] text-[#2A2A2A]'
                          : 'bg-[#2A2A2A] text-[#F4EDE0]'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    {isHighlight && <Sparkles className="w-5 h-5 text-[#F0928F]" />}
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl leading-none">
                    {pkg.name}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span
                      className={`font-display text-5xl leading-none ${
                        isHighlight ? 'text-[#F0928F]' : 'text-[#2A2A2A]'
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span className="font-mono text-xs opacity-80">{pkg.period}</span>
                  </div>

                  <p
                    className={`mt-2 text-sm ${
                      isHighlight ? 'text-[#D9CFBB]' : 'text-[#6B4A45]'
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isHighlight ? 'text-[#F0928F]' : 'text-[#6B4A45]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-current/15">
                  <MagneticButton
                    onClick={() =>
                      openWhatsApp({
                        source: `package_${pkg.id}`,
                        message: `Hi Kalaarth team! I want to choose the "${pkg.name}" (${pkg.price}${pkg.period}) plan for my brand. Please share next steps!`,
                      })
                    }
                    className={`w-full py-3.5 rounded-xl text-xl ${
                      isHighlight
                        ? 'bg-[#F0928F] text-[#2A2A2A]'
                        : 'bg-[#F4EDE0] text-[#2A2A2A]'
                    }`}
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Choose This Plan</span>
                  </MagneticButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
