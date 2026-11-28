import React from 'react';
import { motion } from 'motion/react';
import { BrandMark } from './BrandMark';

export const StorySection: React.FC = () => {
  return (
    <section
      id="story"
      className="relative bg-[#F4EFE7] text-[#211813] py-24 sm:py-32 lg:py-40 editorial-grain"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#777B60] mb-4">
              02. Our Story · Philosophy
            </p>
            <h2 className="font-display font-normal text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[0.98] tracking-[-0.02em] text-[#211813] text-balance">
              BUILT AROUND THE MOMENTS THAT MATTER.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <div className="mb-4">
              <BrandMark size="sm" tone="dark" />
            </div>
            <p className="font-sans text-base sm:text-lg text-[#211813]/85 leading-relaxed">
              KOVZ (CONCEPT) is imagined as a quiet sanctuary for contemporary
              hospitality—where thoughtful architecture, deliberate coffee craft,
              and warm human connection shape the cadence of each day.
            </p>
          </div>
        </div>

        {/* Alternating Text & Image Editorial Blocks */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 overflow-hidden bg-[#211813]/5"
          >
            <div className="aspect-[9/16] max-h-[640px] w-full overflow-hidden">
              <img
                src="/assets/stills/still_bookshelf.jpg"
                alt="Barista in deep olive embroidered uniform carrying a wooden tray with dessert and coffee at KOVZ (CONCEPT)"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-7 lg:pl-8 space-y-10">
            <div className="border-t border-[#211813]/15 pt-8">
              <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#777B60] mb-3">
                Craft & Presence
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#211813] font-normal leading-tight">
                Unhurried attention to every pour and plate.
              </h3>
              <p className="mt-4 font-sans text-sm sm:text-base text-[#211813]/75 leading-relaxed max-w-xl">
                Rather than rushing the morning ritual, KOVZ (CONCEPT) centers on
                measured details: calibrated espresso extractions, slow-steeped
                cold brew balanced with fruit aromatics, and warm bakery plates
                served with quiet poise.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#211813]/15">
              <div>
                <h4 className="font-display text-2xl text-[#211813]">
                  Creativity & Restraint
                </h4>
                <p className="mt-2 font-sans text-sm text-[#211813]/75 leading-relaxed">
                  Tactile walnut timber, emerald ceramic tiles, and soft light
                  replace loud ornament with calm clarity.
                </p>
              </div>
              <div>
                <h4 className="font-display text-2xl text-[#211813]">
                  Everyday Community
                </h4>
                <p className="mt-2 font-sans text-sm text-[#211813]/75 leading-relaxed">
                  Designed equally for solitary reading corners, afternoon cake
                  pairings, and long evening conversations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Second Alternating Spread */}
        <div className="mt-20 sm:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 lg:pr-8 order-2 lg:order-1">
            <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#777B60] mb-3">
              Atmosphere
            </p>
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#211813] font-normal leading-[1.06] text-balance">
              A place shaped around light, texture, and table conversation.
            </h3>
            <p className="mt-5 font-sans text-sm sm:text-base text-[#211813]/75 leading-relaxed max-w-lg">
              From sunlit wood tables framed by indoor palms to the soft amber
              glow of evening floor lamps, KOVZ (CONCEPT) treats everyday coffee
              moments as a deliberate design experience.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-1 lg:order-2 overflow-hidden bg-[#211813]/5"
          >
            <div className="aspect-[9/16] max-h-[600px] w-full overflow-hidden">
              <img
                src="/assets/stills/still_cookie_table.jpg"
                alt="Sunlit round wooden table with cookies on house parchment and iced coffee beside indoor palms"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
