import React from 'react';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Experience', href: '#experience' },
  { label: 'Our Creations', href: '#creations' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
  { label: 'Newsletter', href: '#newsletter' },
];

export const Footer: React.FC = () => {
  const scrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#211813] text-[#F4EFE7] pt-24 sm:pt-32 pb-12 border-t border-[#C8B9A5]/15">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Oversized Editorial Headline */}
        <div className="pb-16 sm:pb-24 border-b border-[#C8B9A5]/15">
          <div className="mb-6">
            <BrandMark size="lg" tone="light" />
          </div>
          <h2 className="font-display font-normal text-[clamp(3rem,8vw,7.5rem)] leading-[0.9] tracking-[-0.03em] text-[#F4EFE7] text-balance">
            SEE YOU OVER COFFEE.
          </h2>
        </div>

        {/* Footer Grid */}
        <div className="py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[#C8B9A5]/15">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#C8B9A5]">
              Brand Concept
            </p>
            <p className="font-sans text-sm text-[#F4EFE7]/75 leading-relaxed max-w-sm">
              KOVZ (CONCEPT) is a fictional specialty café portfolio
              demonstration pairing actual café visuals with contemporary
              editorial hospitality design.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#C8B9A5]">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-sans">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-[#F4EFE7]/80 hover:text-[#C8B9A5] transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#C8B9A5]">
              Placeholders & Hours
            </p>
            <div className="space-y-2 text-sm font-sans text-[#F4EFE7]/80">
              <p>[ Address Placeholder ]</p>
              <p>hello@kovz-concept.example</p>
              <p className="tabular-nums">+000 0000 0000 (Placeholder)</p>
              <p className="pt-2 text-xs text-[#C8B9A5] tabular-nums">
                Daily · 07:30 — 23:00
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#C8B9A5]">
              Social (Placeholders)
            </p>
            <ul className="space-y-2.5 text-sm font-sans text-[#F4EFE7]/80">
              <li>Instagram · @kovz.concept</li>
              <li>Journal · Editorial</li>
              <li>
                <a
                  href="#newsletter"
                  onClick={(e) => scrollTo(e, '#newsletter')}
                  className="inline-block border-b border-[#C8B9A5]/40 pb-0.5 hover:text-[#C8B9A5] transition-colors"
                >
                  Newsletter Sign-up
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-sans text-[#C8B9A5]/70">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()}</span>
            <BrandMark size="sm" tone="light" className="!text-xs" />
            <span>· Fictional Portfolio Demonstration</span>
          </div>
          <p className="tracking-[0.14em] uppercase text-[10px]">
            A Different Kind of Everyday
          </p>
        </div>
      </div>
    </footer>
  );
};
