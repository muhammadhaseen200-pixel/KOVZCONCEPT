import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { EXPERIENCE_CHAPTERS, HERO_VIDEO_SRC } from '../data/kovzData';

export const ExperienceSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeChapter = EXPERIENCE_CHAPTERS[activeIndex];

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setVideoPlaying(true);
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  return (
    <section
      id="experience"
      className="relative bg-[#211813] text-[#F4EFE7] py-24 sm:py-32 lg:py-40 editorial-grain-dark"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 sm:pb-16 border-b border-[#C8B9A5]/15">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#C8B9A5] mb-4">
              03. The Experience · Space & Motion
            </p>
            <h2 className="font-display font-normal text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.02em] text-[#F4EFE7] text-balance">
              MORE THAN JUST A PLACE FOR COFFEE.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="font-sans text-sm sm:text-base text-[#C8B9A5]/85 leading-relaxed">
              Step inside KOVZ (CONCEPT) through moving footage and extracted
              spatial frames—lighting, seating, espresso craft, and evening
              stillness.
            </p>
          </div>
        </div>

        {/* Main Architectural Walk-through */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Uploaded Café Video Frame */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden bg-[#171717] aspect-[9/16] max-h-[640px] mx-auto">
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/assets/stills/still_wall_quote.jpg"
                aria-label="KOVZ (CONCEPT) architectural space walkthrough film"
                className="w-full h-full object-cover"
              >
                <source src={HERO_VIDEO_SRC} type="video/mp4" />
              </video>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-transparent pointer-events-none"
              />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8B9A5]">
                    Original Film
                  </p>
                  <p className="font-display text-lg text-[#F4EFE7]">
                    Inside KOVZ (CONCEPT)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={videoPlaying ? 'Pause café film' : 'Play café film'}
                  className="w-11 h-11 inline-flex items-center justify-center bg-[#F4EFE7] text-[#211813] hover:bg-[#C8B9A5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
                >
                  {videoPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Center: Selected Spatial Still */}
          <div className="lg:col-span-4">
            <motion.div
              key={activeChapter.id}
              initial={{ opacity: 0.35, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden bg-[#171717] aspect-[9/16] max-h-[640px] mx-auto"
            >
              <img
                src={activeChapter.image}
                alt={activeChapter.alt}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[10px] font-sans uppercase tracking-[0.24em] text-[#C8B9A5]">
                  {activeChapter.index} · {activeChapter.caption}
                </p>
                <p className="mt-1 font-display text-2xl text-[#F4EFE7]">
                  {activeChapter.title}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive Chapter Selector */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full">
            <div className="space-y-1 border-t border-[#C8B9A5]/15">
              {EXPERIENCE_CHAPTERS.map((chapter, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left py-4 px-4 border-b border-[#C8B9A5]/15 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5] ${
                      isSelected
                        ? 'bg-[#F4EFE7] text-[#211813]'
                        : 'text-[#F4EFE7] hover:bg-[#F4EFE7]/5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span
                          className={`text-[11px] font-sans tabular-nums tracking-[0.18em] ${
                            isSelected ? 'text-[#777B60]' : 'text-[#C8B9A5]/70'
                          }`}
                        >
                          {chapter.index}
                        </span>
                        <span className="font-display text-xl sm:text-2xl truncate">
                          {chapter.title}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-sans uppercase tracking-[0.2em] shrink-0 ${
                          isSelected ? 'text-[#211813]' : 'text-[#C8B9A5]/60'
                        }`}
                      >
                        {chapter.caption}
                      </span>
                    </div>

                    {isSelected && (
                      <p className="mt-3 font-sans text-xs sm:text-sm text-[#211813]/80 leading-relaxed">
                        {chapter.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-[#C8B9A5]/15 text-xs font-sans text-[#C8B9A5]/75 leading-relaxed">
              Every architectural frame in this showcase is captured directly
              from the uploaded KOVZ (CONCEPT) café footage.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
