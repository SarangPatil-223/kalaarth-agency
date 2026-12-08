import { useEffect, useState } from 'react';
import { Phone, MessageCircle, FileText, X } from 'lucide-react';
import { siteConfig } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export default function StickyConversionTools() {
  const [showIdleToast, setShowIdleToast] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIdleToast(true);
    }, 25000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* 25-Second Non-Annoying Idle Prompt Toast */}
      {showIdleToast && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-24 right-3 sm:right-6 z-50 max-w-[290px] bg-[#F4EDE0] text-[#2A2A2A] border-2 border-[#2A2A2A] shadow-[4px_4px_0_#2A2A2A] rounded-2xl p-3.5"
        >
          <button
            type="button"
            onClick={() => setShowIdleToast(false)}
            aria-label="Dismiss prompt"
            className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-[#2A2A2A] text-[#F4EDE0] flex items-center justify-center cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <p className="text-xs font-bold leading-snug pr-2">
            Need a quote in 5 minutes? Chat on WhatsApp
          </p>
          <button
            type="button"
            onClick={() => {
              setShowIdleToast(false);
              openWhatsApp({
                source: 'idle_25s_toast',
                message: 'Hi Kalaarth! I need a quick quote for my brand.',
              });
            }}
            className="mt-2 w-full min-h-[40px] rounded-lg bg-[#F0928F] border-2 border-[#2A2A2A] font-display text-base tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat Now</span>
          </button>
        </div>
      )}

      {/* Floating WhatsApp Button (Desktop & Tablet bottom-right, pulsing ring) */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50">
        <span
          aria-hidden="true"
          className="wa-pulse-ring absolute inset-0 rounded-full bg-[#F0928F]"
        />
        <button
          type="button"
          onClick={() =>
            openWhatsApp({
              source: 'floating_whatsapp_btn',
              message: siteConfig.contact.defaultWhatsAppMessage,
            })
          }
          aria-label="Chat with Kalaarth on WhatsApp"
          className="relative w-14 h-14 rounded-full bg-[#F0928F] text-[#2A2A2A] border-2 border-[#2A2A2A] shadow-[4px_4px_0_#2A2A2A] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      </div>

      {/* Sticky Mobile Bottom Conversion Bar (iPhone notch / home bar safe area) */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#2A2A2A]/95 backdrop-blur-md border-t-2 border-[#F0928F] px-3 pt-2"
        style={{ paddingBottom: 'calc(8px + env(safe-area-inset-bottom))' }}
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={`tel:${siteConfig.contact.phones[0].tel}`}
            onClick={() => trackEvent('call_click', { source: 'mobile_sticky_bar' })}
            className="min-h-[44px] rounded-xl bg-[#F4EDE0] text-[#2A2A2A] border border-[#2A2A2A] font-display text-base tracking-wider flex items-center justify-center gap-1.5"
          >
            <Phone className="w-4 h-4" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() =>
              openWhatsApp({
                source: 'mobile_sticky_bar',
                message: siteConfig.contact.defaultWhatsAppMessage,
              })
            }
            className="relative min-h-[44px] rounded-xl bg-[#F0928F] text-[#2A2A2A] border border-[#2A2A2A] font-display text-base tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </button>

          <a
            href="#inquiry"
            onClick={() => trackEvent('quote_scroll_click', { source: 'mobile_sticky_bar' })}
            className="min-h-[44px] rounded-xl bg-[#B07A7A] text-[#F4EDE0] border border-[#2A2A2A] font-display text-base tracking-wider flex items-center justify-center gap-1.5"
          >
            <FileText className="w-4 h-4" />
            <span>Get Quote</span>
          </a>
        </div>
      </div>
    </>
  );
}
