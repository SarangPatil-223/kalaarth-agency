import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import KalaarthWordmark from './KalaarthWordmark';
import { openWhatsApp } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Showcases', href: '#mockups' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Packages', href: '#packages' },
  { label: 'Quote', href: '#inquiry' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-2.5 z-40 px-3 sm:px-6 pt-2">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto bg-[#F4EDE0]/95 backdrop-blur-sm border-2 border-[#2A2A2A] shadow-[3px_3px_0_#2A2A2A] rounded-xl px-3 sm:px-5 py-2 flex items-center justify-between"
      >
        <a href="#top" className="focus:outline-none" aria-label="Kalaarth Home">
          <KalaarthWordmark size="sm" showSubline={false} />
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-display text-lg tracking-wider text-[#2A2A2A] hover:text-[#B07A7A] transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openWhatsApp({ source: 'navbar_cta' })}
            className="ink-btn tap-ripple bg-[#F0928F] text-[#2A2A2A] px-3 sm:px-4 py-1.5 rounded-lg font-display text-base sm:text-lg tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>1-Tap Quote</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-lg border-2 border-[#2A2A2A] bg-[#D9CFBB] text-[#2A2A2A]"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {open && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 bg-[#F4EDE0] border-2 border-[#2A2A2A] shadow-[4px_4px_0_#2A2A2A] rounded-xl p-4">
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center min-h-[44px] rounded-lg border border-[#2A2A2A]/30 bg-[#D9CFBB]/60 font-display text-lg tracking-wider text-[#2A2A2A] active:bg-[#F0928F]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
