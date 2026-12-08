import { useEffect, useState } from 'react';
import { Phone, Mail, MessageCircle, Clapperboard, CheckCircle2 } from 'lucide-react';
import ClapperboardTitle from '../components/ClapperboardTitle';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../data/site';
import { buildInquiryMessage, openWhatsApp } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export default function InquirySection({ preselectedService }) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [service, setService] = useState(preselectedService || 'Reels');
  const [budget, setBudget] = useState('₹25k – ₹50k');
  const [message, setMessage] = useState('');
  const [phoneIndex, setPhoneIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) setService(preselectedService);
  }, [preselectedService]);

  const sendOptionalBackup = async (payload) => {
    const { googleSheetsWebhookUrl, formspreeEndpoint } = siteConfig.leadBackup;
    try {
      if (formspreeEndpoint) {
        await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      if (googleSheetsWebhookUrl) {
        await fetch(googleSheetsWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
    } catch {
      // Non-blocking backup
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedMsg = buildInquiryMessage({
      name,
      brand,
      service,
      budget,
      message,
    });

    trackEvent('form_submit', { service, budget, phoneIndex });
    sendOptionalBackup({
      name,
      brand,
      service,
      budget,
      message,
      targetPhone: siteConfig.contact.phones[phoneIndex].display,
      timestamp: new Date().toISOString(),
    });

    setSubmitted(true);
    openWhatsApp({
      phoneIndex,
      message: formattedMsg,
      source: 'inquiry_form_submit',
    });
  };

  return (
    <section
      id="inquiry"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#2A2A2A] text-[#F4EDE0] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <ClapperboardTitle
          light
          sceneNumber="SCENE 11"
          take="ACTION!"
          kicker="1-TAP LEAD FORM"
          title="Let's Scale Your Brand"
          subtitle="Pick what you need, tap once, and your pre-filled brief lands directly on our studio WhatsApp. Zero lengthy back-and-forth."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 bg-[#F4EDE0] text-[#2A2A2A] border-2 border-[#F0928F] shadow-[6px_6px_0_#F0928F] rounded-2xl p-5 sm:p-7 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="lead-name"
                  className="block font-display text-xl tracking-wide mb-1"
                >
                  Your Name *
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Sharma"
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border-2 border-[#2A2A2A] bg-[#D9CFBB]/45 text-base text-[#2A2A2A] placeholder:text-[#6B4A45]/70 focus:outline-none focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-brand"
                  className="block font-display text-xl tracking-wide mb-1"
                >
                  Brand / Business Name *
                </label>
                <input
                  id="lead-brand"
                  type="text"
                  required
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g. Veda Brews"
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border-2 border-[#2A2A2A] bg-[#D9CFBB]/45 text-base text-[#2A2A2A] placeholder:text-[#6B4A45]/70 focus:outline-none focus:bg-white"
                />
              </div>
            </div>

            {/* Service Needed Chips */}
            <div>
              <span className="block font-display text-xl tracking-wide mb-2">
                Service Needed
              </span>
              <div className="flex flex-wrap gap-2">
                {siteConfig.formOptions.services.map((opt) => {
                  const active = service === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setService(opt)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-[#2A2A2A] font-medium text-sm cursor-pointer transition-all ${
                        active
                          ? 'bg-[#F0928F] text-[#2A2A2A] font-bold shadow-[2px_2px_0_#2A2A2A]'
                          : 'bg-[#D9CFBB]/50 text-[#2A2A2A]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget Range Chips */}
            <div>
              <span className="block font-display text-xl tracking-wide mb-2">
                Monthly / Project Budget
              </span>
              <div className="flex flex-wrap gap-2">
                {siteConfig.formOptions.budgets.map((b) => {
                  const active = budget === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudget(b)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-[#2A2A2A] font-medium text-sm cursor-pointer transition-all ${
                        active
                          ? 'bg-[#2A2A2A] text-[#F0928F] font-bold'
                          : 'bg-[#D9CFBB]/50 text-[#2A2A2A]'
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Message */}
            <div>
              <label
                htmlFor="lead-msg"
                className="block font-display text-xl tracking-wide mb-1"
              >
                Quick Brief (Optional)
              </label>
              <textarea
                id="lead-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your launch date, references, or goals..."
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#2A2A2A] bg-[#D9CFBB]/45 text-base text-[#2A2A2A] placeholder:text-[#6B4A45]/70 focus:outline-none focus:bg-white"
              />
            </div>

            {/* Choose which WhatsApp number */}
            <div>
              <span className="block font-display text-lg tracking-wide mb-2 text-[#6B4A45]">
                Send WhatsApp Inquiry To:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {siteConfig.contact.phones.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPhoneIndex(idx)}
                    className={`min-h-[48px] px-3.5 py-2 rounded-xl border-2 border-[#2A2A2A] text-left cursor-pointer flex items-center justify-between ${
                      phoneIndex === idx
                        ? 'bg-[#F0928F] text-[#2A2A2A] font-bold'
                        : 'bg-white text-[#2A2A2A]'
                    }`}
                  >
                    <div>
                      <div className="text-[11px] font-mono uppercase opacity-75">
                        {p.label}
                      </div>
                      <div className="text-sm font-bold">{p.display}</div>
                    </div>
                    <MessageCircle className="w-4 h-4 shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            <MagneticButton
              type="submit"
              className="w-full bg-[#F0928F] text-[#2A2A2A] py-4 rounded-xl text-2xl"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Send Inquiry on WhatsApp →</span>
            </MagneticButton>

            {submitted && (
              <div
                role="status"
                className="p-4 rounded-xl bg-[#2A2A2A] text-[#F4EDE0] border-2 border-[#F0928F] flex items-center gap-3 animate-pulse"
              >
                <Clapperboard className="w-7 h-7 text-[#F0928F] shrink-0" />
                <div>
                  <div className="font-display text-2xl text-[#F0928F] leading-none">
                    ACTION! BRIEF DISPATCHED
                  </div>
                  <p className="text-xs sm:text-sm text-[#D9CFBB] mt-0.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F0928F]" />
                    <span>We&apos;ll reply within 1 hour on WhatsApp.</span>
                  </p>
                </div>
              </div>
            )}
          </form>

          {/* Direct 1-Tap Channels */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#363332] border-2 border-[#F4EDE0]/25 rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-2xl text-[#F0928F]">
                Prefer a Direct Call or Email?
              </h3>
              <p className="text-xs sm:text-sm text-[#D9CFBB]">
                Tap below to ring our studio desk or mail your creative deck.
              </p>

              <a
                href={`tel:${siteConfig.contact.phones[0].tel}`}
                onClick={() => trackEvent('call_click', { phone: 'primary' })}
                className="ink-btn w-full bg-[#F4EDE0] text-[#2A2A2A] px-4 py-3 rounded-xl font-display text-lg tracking-wider flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#B07A7A]" />
                  Call {siteConfig.contact.phones[0].display}
                </span>
                <span className="text-xs font-mono">1-TAP</span>
              </a>

              <a
                href={`tel:${siteConfig.contact.phones[1].tel}`}
                onClick={() => trackEvent('call_click', { phone: 'secondary' })}
                className="ink-btn w-full bg-[#D9CFBB] text-[#2A2A2A] px-4 py-3 rounded-xl font-display text-lg tracking-wider flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#6B4A45]" />
                  Call {siteConfig.contact.phones[1].display}
                </span>
                <span className="text-xs font-mono">ALT</span>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                  'Creative Inquiry — Kalaarth'
                )}`}
                onClick={() => trackEvent('email_click', { source: 'inquiry_panel' })}
                className="ink-btn w-full bg-[#F0928F] text-[#2A2A2A] px-4 py-3 rounded-xl font-display text-lg tracking-wider flex items-center justify-between"
              >
                <span className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </span>
              </a>
            </div>

            <div className="bg-[#363332] border-2 border-[#F4EDE0]/20 rounded-2xl p-5">
              <div className="font-mono text-xs text-[#F0928F] uppercase mb-1">
                STUDIO HOURS
              </div>
              <p className="text-sm text-[#F4EDE0] font-medium">
                Mon – Sat • 10:00 AM to 8:00 PM IST
              </p>
              <p className="text-xs text-[#D9CFBB] mt-1">
                Average WhatsApp reply time: under 15 minutes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
