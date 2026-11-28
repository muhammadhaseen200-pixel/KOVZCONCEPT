import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { CREATIONS, CreationItem } from '../data/kovzData';
import { LightboxImage } from './LightboxModal';

interface CreationsSectionProps {
  onOpenLightbox: (items: LightboxImage[], index: number) => void;
}

type FilterCategory = 'All' | 'Beverages' | 'Sweets & Bakery' | 'Menu Board';
const FILTERS: FilterCategory[] = [
  'All',
  'Beverages',
  'Sweets & Bakery',
  'Menu Board',
];

export const CreationsSection: React.FC<CreationsSectionProps> = ({
  onOpenLightbox,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const filtered =
    activeFilter === 'All'
      ? CREATIONS
      : CREATIONS.filter((item) => item.category === activeFilter);

  const openItemInLightbox = (item: CreationItem) => {
    const lightboxList: LightboxImage[] = filtered.map((entry) => ({
      image: entry.image,
      title: entry.title ?? 'From the Café Floor',
      subtitle: entry.subtitle,
      alt: entry.alt,
    }));
    const idx = filtered.findIndex((entry) => entry.id === item.id);
    onOpenLightbox(lightboxList, Math.max(0, idx));
  };

  return (
    <section
      id="creations"
      className="relative bg-[#F4EFE7] text-[#211813] py-24 sm:py-32 lg:py-40 editorial-grain"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 sm:pb-16 border-b border-[#211813]/15">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#777B60] mb-4">
              01. Our Creations · KOVZ (CONCEPT)
            </p>
            <h2 className="font-display font-normal text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.02em] text-[#211813] text-balance">
              MADE TO BE EXPERIENCED.
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6 lg:items-end">
            <p className="font-sans text-sm sm:text-base text-[#211813]/75 leading-relaxed lg:text-right max-w-md">
              Photographed offerings from the KOVZ (CONCEPT) bar and pastry
              kitchen—presented exactly as crafted, without embellishment.
            </p>

            {/* Interactive Category Filter */}
            <div
              role="tablist"
              aria-label="Filter café creations"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#211813]/5 border border-[#211813]/12"
            >
              {FILTERS.map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-3.5 py-2 text-[11px] font-sans uppercase tracking-[0.16em] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#777B60] ${
                      active
                        ? 'bg-[#211813] text-[#F4EFE7]'
                        : 'text-[#211813]/70 hover:text-[#211813]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetrical Editorial Layout */}
        <div className="mt-14 sm:mt-20 space-y-20 sm:space-y-28">
          {filtered.map((item, idx) => {
            const isEven = idx % 2 === 0;
            const isMenuBoard = item.id === 'house-menu-board';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Photograph Frame */}
                <div
                  className={`${
                    isMenuBoard
                      ? 'lg:col-span-6'
                      : isEven
                        ? 'lg:col-span-7'
                        : 'lg:col-span-7 lg:order-2'
                  }`}
                >
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => openItemInLightbox(item)}
                    aria-label={`Inspect ${item.title ?? 'offering'} photograph`}
                    className="group relative block w-full text-left overflow-hidden bg-[#211813]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#777B60]"
                  >
                    <div
                      className={`relative w-full overflow-hidden ${item.aspectClass} max-h-[760px] mx-auto`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#211813]/0 group-hover:bg-[#211813]/15 transition-colors duration-300"
                      />
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 bg-[#211813]/85 text-[#F4EFE7] text-[10px] font-sans uppercase tracking-[0.2em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </span>
                    </div>
                  </button>
                </div>

                {/* Editorial Caption Column */}
                <div
                  className={`${
                    isMenuBoard
                      ? 'lg:col-span-6'
                      : isEven
                        ? 'lg:col-span-5'
                        : 'lg:col-span-5 lg:order-1'
                  } flex flex-col justify-center`}
                >
                  <div className="flex items-center gap-3 text-[11px] font-sans uppercase tracking-[0.22em] text-[#777B60] mb-4">
                    <span className="tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.subtitle}</span>
                  </div>

                  {item.title ? (
                    <h3 className="font-display font-normal text-3xl sm:text-4xl lg:text-5xl leading-[1.05] text-[#211813] text-balance">
                      {item.title}
                    </h3>
                  ) : (
                    <h3 className="font-display italic font-normal text-3xl sm:text-4xl leading-[1.1] text-[#211813]/85">
                      Plate & Pour Study
                    </h3>
                  )}

                  <p className="mt-5 font-sans text-sm sm:text-base text-[#211813]/80 leading-relaxed max-w-lg">
                    {item.description}
                  </p>

                  {item.notes && (
                    <p className="mt-6 pt-5 border-t border-[#211813]/15 text-xs font-sans tracking-[0.14em] uppercase text-[#211813]/65">
                      {item.notes}
                    </p>
                  )}

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => openItemInLightbox(item)}
                      className="inline-flex items-center gap-3 text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#211813] border-b border-[#211813]/40 pb-1.5 hover:border-[#211813] hover:text-[#777B60] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#777B60]"
                    >
                      <span>View Full Frame</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
