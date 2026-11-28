import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'OUR STORY', href: '#story' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'OUR CREATIONS', href: '#creations' },
  { label: 'GALLERY', href: '#gallery' },
  { label: 'CONTACT', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#211813]/92 backdrop-blur-md border-b border-[#C8B9A5]/15 py-3.5'
            : 'bg-gradient-to-b from-[#171717]/75 via-[#171717]/30 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="text-[#F4EFE7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5] rounded-sm"
            aria-label="KOVZ (CONCEPT) Home"
          >
            <BrandMark size="sm" tone="light" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="group relative text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#F4EFE7]/85 hover:text-[#F4EFE7] transition-colors whitespace-nowrap shrink-0 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C8B9A5] scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#reservations"
              onClick={(e) => handleLinkClick(e, '#reservations')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[11px] font-sans font-medium uppercase tracking-[0.2em] bg-[#F4EFE7] text-[#211813] hover:bg-[#C8B9A5] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
            >
              RESERVE A TABLE
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4EFE7] border border-[#C8B9A5]/30 hover:border-[#C8B9A5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#211813] text-[#F4EFE7] flex flex-col justify-between px-6 pt-24 pb-10 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-5 mt-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C8B9A5]/70">
                Navigation
              </p>
              <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + idx * 0.04, duration: 0.3 }}
                    className="font-display text-3xl sm:text-4xl tracking-wide text-[#F4EFE7] hover:text-[#C8B9A5] transition-colors py-1.5 border-b border-[#C8B9A5]/10"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="pt-8 flex flex-col gap-6 border-t border-[#C8B9A5]/15">
              <a
                href="#reservations"
                onClick={(e) => handleLinkClick(e, '#reservations')}
                className="w-full inline-flex items-center justify-center py-4 px-6 bg-[#F4EFE7] text-[#211813] text-xs font-sans font-semibold uppercase tracking-[0.22em] hover:bg-[#C8B9A5] transition-colors"
              >
                RESERVE A TABLE
              </a>
              <div className="flex items-center justify-between text-xs text-[#C8B9A5]">
                <BrandMark size="sm" tone="light" />
                <span className="tracking-wider uppercase text-[10px]">
                  Daily · 07:30 — 23:00
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
