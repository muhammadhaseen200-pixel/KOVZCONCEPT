import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_VIDEO_SRC } from '../data/kovzData';
import { BrandMark } from './BrandMark';

export const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#171717] text-[#F4EFE7] flex flex-col justify-end"
    >
      {/* Full-bleed uploaded café video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/assets/stills/still_wall_quote.jpg"
        aria-label="KOVZ (CONCEPT) café interior, coffee extraction, and atmosphere video"
        className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
      >
        <source src={HERO_VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Measured contrast scrims for high legibility across all video frames */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#171717]/75 via-[#211813]/45 to-[#211813]/92"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171717]/70 via-[#171717]/30 to-transparent"
      />

      {/* Editorial content frame */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 sm:mb-7"
            >
              <BrandMark size="xl" tone="light" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-normal text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.02em] text-[#F4EFE7] max-w-4xl text-balance"
            >
              A DIFFERENT KIND OF EVERYDAY.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-7 font-sans text-base sm:text-lg text-[#C8B9A5] max-w-xl leading-relaxed"
            >
              Coffee, conversations and everything in between.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#experience')}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#F4EFE7] text-[#211813] text-[11px] font-sans font-semibold uppercase tracking-[0.22em] hover:bg-[#C8B9A5] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
              >
                <span>EXPLORE OUR SPACE</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#creations')}
                className="inline-flex items-center justify-center px-7 py-4 border border-[#C8B9A5]/50 text-[#F4EFE7] text-[11px] font-sans font-medium uppercase tracking-[0.22em] hover:border-[#F4EFE7] hover:bg-[#F4EFE7]/10 transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
              >
                DISCOVER THE EXPERIENCE
              </button>
            </motion.div>
          </div>

          {/* Right bottom editorial scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="lg:col-span-4 flex lg:flex-col items-center lg:items-end justify-between lg:justify-end gap-4 pt-6 lg:pt-0 border-t border-[#C8B9A5]/20 lg:border-t-0"
          >
            <div className="text-left lg:text-right">
              <p className="text-[11px] font-sans uppercase tracking-[0.26em] text-[#C8B9A5]">
                Specialty Café Concept
              </p>
              <p className="mt-1 text-xs font-sans text-[#F4EFE7]/75">
                Espresso · Cold Brew · Bakery
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('#creations')}
              aria-label="Scroll down to discover creations"
              className="group flex items-center gap-3 text-[11px] font-sans uppercase tracking-[0.24em] text-[#C8B9A5] hover:text-[#F4EFE7] transition-colors py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
            >
              <span>Scroll</span>
              <span className="relative block w-px h-10 bg-[#C8B9A5]/30 overflow-hidden">
                <motion.span
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-x-0 top-0 h-1/2 bg-[#F4EFE7]"
                />
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
