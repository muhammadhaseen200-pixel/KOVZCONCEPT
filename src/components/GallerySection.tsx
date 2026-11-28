import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GALLERY_ITEMS } from '../data/kovzData';
import { LightboxImage } from './LightboxModal';

interface GallerySectionProps {
  onOpenLightbox: (items: LightboxImage[], index: number) => void;
}

type GalleryCategory = 'All' | 'Creations' | 'Interiors' | 'Atmosphere';
const CATEGORIES: GalleryCategory[] = [
  'All',
  'Creations',
  'Interiors',
  'Atmosphere',
];

export const GallerySection: React.FC<GallerySectionProps> = ({
  onOpenLightbox,
}) => {
  const [filter, setFilter] = useState<GalleryCategory>('All');

  const items =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  const openLightboxAt = (idx: number) => {
    onOpenLightbox(
      items.map((item) => ({
        image: item.image,
        title: item.title,
        subtitle: `${item.category} · ${item.sourceLabel}`,
        alt: item.alt,
      })),
      idx
    );
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#F4EFE7] text-[#211813] py-24 sm:py-32 lg:py-40 editorial-grain"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Filter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#211813]/15">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#777B60] mb-4">
              04. Gallery · Visual Archive
            </p>
            <h2 className="font-display font-normal text-[clamp(2.4rem,4.8vw,4.3rem)] leading-[0.98] tracking-[-0.02em] text-[#211813] text-balance">
              CURATED FRAMES OF KOVZ (CONCEPT).
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              role="tablist"
              aria-label="Filter gallery items"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#211813]/5 border border-[#211813]/12"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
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

        {/* Asymmetric Masonry Grid */}
        <div className="mt-14 columns-1 sm:columns-2 lg:columns-3 gap-6 sm:gap-8 space-y-6 sm:space-y-8">
          {items.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.65,
                delay: (idx % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="break-inside-avoid group"
            >
              <button
                type="button"
                data-cursor="view"
                onClick={() => openLightboxAt(idx)}
                className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#777B60]"
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#211813]/5 ${item.aspectClass}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#211813]/0 group-hover:bg-[#211813]/15 transition-colors duration-300"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 pb-2 border-b border-[#211813]/10">
                  <span className="font-display text-xl text-[#211813] group-hover:text-[#777B60] transition-colors">
                    {item.title}
                  </span>
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#211813]/55 shrink-0">
                    {item.category}
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
