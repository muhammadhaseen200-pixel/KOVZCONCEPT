import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

export interface LightboxImage {
  image: string;
  title: string;
  subtitle?: string;
  alt: string;
}

interface LightboxModalProps {
  items: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#171717]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto flex items-center justify-between text-[#F4EFE7]"
          >
            <BrandMark size="sm" tone="light" />
            <div className="flex items-center gap-4">
              <span className="text-xs font-sans tabular-nums tracking-[0.2em] text-[#C8B9A5]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close image viewer"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#C8B9A5]/30 text-[#F4EFE7] hover:bg-[#F4EFE7] hover:text-[#211813] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto my-auto flex items-center justify-between gap-3 sm:gap-6 py-4"
          >
            {items.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="w-11 h-11 shrink-0 inline-flex items-center justify-center border border-[#C8B9A5]/30 text-[#F4EFE7] hover:border-[#F4EFE7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : (
              <div className="w-11" />
            )}

            <motion.div
              key={activeItem.image}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center max-h-[75vh] w-full"
            >
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[68vh] w-auto max-w-full object-contain shadow-2xl"
              />
            </motion.div>

            {items.length > 1 ? (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="w-11 h-11 shrink-0 inline-flex items-center justify-center border border-[#C8B9A5]/30 text-[#F4EFE7] hover:border-[#F4EFE7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <div className="w-11" />
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full mx-auto text-center text-[#F4EFE7]"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-normal">
              {activeItem.title}
            </h3>
            {activeItem.subtitle && (
              <p className="mt-1 text-xs font-sans uppercase tracking-[0.22em] text-[#C8B9A5]">
                {activeItem.subtitle}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
