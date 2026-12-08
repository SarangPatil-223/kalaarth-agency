import { Camera, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import KalaarthWordmark from '../components/KalaarthWordmark';
import { siteConfig } from '../data/site';
import { trackEvent } from '../utils/analytics';

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2A2A2A] text-[#F4EDE0] border-t-4 border-[#F0928F] pt-12 pb-24 md:pb-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#F4EDE0]/15 items-start">
          <div className="md:col-span-5">
            <KalaarthWordmark size="lg" light showSubline />
            <p className="mt-4 text-sm text-[#D9CFBB] max-w-sm leading-relaxed">
              {siteConfig.brand.tagline}. Crafting tactile brand films, high-retention Reels, product visuals, and ROI-first ad creatives across India.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <div className="font-display text-xl text-[#F0928F] tracking-wider">
              Studio Contact
            </div>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              onClick={() => trackEvent('email_click', { source: 'footer' })}
              className="flex items-center gap-2 text-[#D9CFBB] hover:text-[#F0928F] min-h-[36px]"
            >
              <Mail className="w-4 h-4 text-[#F0928F]" />
              <span>{siteConfig.contact.email}</span>
            </a>
            {siteConfig.contact.phones.map((p) => (
              <a
                key={p.id}
                href={`tel:${p.tel}`}
                onClick={() => trackEvent('call_click', { source: 'footer', phone: p.id })}
                className="flex items-center gap-2 text-[#D9CFBB] hover:text-[#F0928F] min-h-[36px]"
              >
                <Phone className="w-4 h-4 text-[#F0928F]" />
                <span>{p.display}</span>
              </a>
            ))}
            <div className="flex items-center gap-2 text-[#D9CFBB] pt-1">
              <MapPin className="w-4 h-4 text-[#F0928F]" />
              <span>{siteConfig.brand.location}</span>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between gap-4">
            <div>
              <div className="font-display text-xl text-[#F0928F] tracking-wider mb-2">
                Social Reels
              </div>
              <div className="flex flex-wrap gap-2">
                {siteConfig.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 min-h-[40px] rounded-lg border border-[#F4EDE0]/25 bg-[#363332] text-xs font-mono text-[#F4EDE0] hover:border-[#F0928F] hover:text-[#F0928F] inline-flex items-center"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Camera-Shutter Back to Top Button */}
            <button
              type="button"
              onClick={scrollToTop}
              className="ink-btn self-start bg-[#F0928F] text-[#2A2A2A] px-4 py-2.5 rounded-xl font-display text-lg tracking-wider flex items-center gap-2 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#D9CFBB]/75 font-mono">
          <span>That&apos;s a wrap! © {new Date().getFullYear()} कलार्थ (Kalaarth). All rights reserved.</span>
          <span>Made for Indian &amp; Global Brands • Seeing the Unseen</span>
        </div>
      </div>
    </footer>
  );
}
