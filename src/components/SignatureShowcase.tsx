import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { LightboxImage } from './LightboxModal';

interface SignatureShowcaseProps {
  onOpenLightbox: (items: LightboxImage[], index: number) => void;
}

const CAMPAIGN_PLATES = [
  {
    id: 'camp-cold-brew',
    label: '01 · Signature Pour',
    title: 'Cold Brew',
    caption:
      'Steeped beyond twenty-four hours. Mango and passionfruit aromatics brightened with dried blood orange.',
    image: '/assets/aistudio/k2_4fed00d2.PNG',
    aspect: 'aspect-[611/756]',
    alt: 'Cold Brew signature beverage campaign poster with dried blood orange slice',
  },
  {
    id: 'camp-hot-choc',
    label: '02 · Winter Season',
    title: 'Hot Chocolate',
    caption:
      'Velvety dark warmth cupped in matte charcoal—finished with whipped cream, marshmallows, and cocoa.',
    image: '/assets/aistudio/k1_b2a94c4f.PNG',
    aspect: 'aspect-[581/766]',
    alt: 'Hot Chocolate KOVZ (CONCEPT) Winter Season campaign photograph',
  },
  {
    id: 'camp-strawberry',
    label: '03 · Patisserie',
    title: 'Strawberry White Chocolate',
    caption:
      'Sunlit sponge layers, fresh strawberries, and whipped cream plated on deep olive ceramic.',
    image: '/assets/aistudio/k3_9083fa38.PNG',
    aspect: 'aspect-square',
    alt: 'Strawberry White Chocolate cake editorial photograph',
  },
];

export const SignatureShowcase: React.FC<SignatureShowcaseProps> = ({
  onOpenLightbox,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const current = CAMPAIGN_PLATES[selectedIdx];

  const handleInspect = (idx: number) => {
    onOpenLightbox(
      CAMPAIGN_PLATES.map((p) => ({
        image: p.image,
        title: p.title,
        subtitle: p.label,
        alt: p.alt,
      })),
      idx
    );
  };

  return (
    <section
      id="signature"
      ref={containerRef}
      className="relative bg-[#171717] text-[#F4EFE7] py-24 sm:py-32 lg:py-40 overflow-hidden editorial-grain-dark"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Campaign Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-9">
            <p className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#C8B9A5] mb-4">
              Signature Campaign · KOVZ (CONCEPT)
            </p>
            <h2 className="font-display font-normal text-[clamp(2.5rem,5.4vw,5rem)] leading-[0.95] tracking-[-0.02em] text-[#F4EFE7] text-balance">
              NOT JUST A MOMENT. AN ENTIRE MOOD.
            </h2>
          </div>

          <div className="lg:col-span-3 lg:text-right">
            <p className="text-xs font-sans uppercase tracking-[0.2em] text-[#C8B9A5]/75">
              Editorial Series
            </p>
          </div>
        </div>

        {/* Asymmetric Campaign Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Cinematic Focal Plate */}
          <div className="lg:col-span-6">
            <motion.div style={{ y: yOffset }} className="relative">
              <button
                type="button"
                data-cursor="view"
                onClick={() => handleInspect(selectedIdx)}
                className="group relative block w-full overflow-hidden bg-[#211813] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
              >
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative w-full ${current.aspect} max-h-[680px] mx-auto overflow-hidden`}
                >
                  <img
                    src={current.image}
                    alt={current.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </motion.div>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Interactive Editorial Plates & Copy */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#777B60] mb-3">
                {current.label}
              </p>
              <h3 className="font-display text-4xl sm:text-5xl text-[#F4EFE7] font-normal leading-tight">
                {current.title}
              </h3>
              <p className="mt-4 font-sans text-sm sm:text-base text-[#C8B9A5] leading-relaxed max-w-md">
                {current.caption}
              </p>
            </div>

            {/* Interactive Selector Strips */}
            <div className="border-t border-[#C8B9A5]/15 pt-6 space-y-2">
              {CAMPAIGN_PLATES.map((plate, index) => {
                const active = index === selectedIdx;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => setSelectedIdx(index)}
                    className={`w-full flex items-center justify-between gap-4 py-4 px-4 text-left border-b border-[#C8B9A5]/10 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5] ${
                      active
                        ? 'bg-[#211813] text-[#F4EFE7]'
                        : 'text-[#C8B9A5]/70 hover:text-[#F4EFE7] hover:bg-[#211813]/40'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="text-[11px] font-sans tabular-nums tracking-[0.2em] text-[#777B60] shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-2xl sm:text-3xl truncate">
                        {plate.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-sans uppercase tracking-[0.22em] shrink-0">
                      {active ? 'Selected' : 'View'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Secondary Asymmetric Pairing Preview */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {CAMPAIGN_PLATES.filter((_, i) => i !== selectedIdx).map((thumb) => {
                const thumbIdx = CAMPAIGN_PLATES.findIndex(
                  (p) => p.id === thumb.id
                );
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setSelectedIdx(thumbIdx)}
                    className="group relative overflow-hidden bg-[#211813] aspect-[4/5] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
                  >
                    <img
                      src={thumb.image}
                      alt={thumb.alt}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 right-3 font-display text-lg text-[#F4EFE7]">
                      {thumb.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
