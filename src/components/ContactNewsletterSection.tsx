import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';

export const ContactNewsletterSection: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
  };

  return (
    <div className="bg-[#F4EFE7] text-[#211813]">
      {/* CONTACT & LOCATION */}
      <section
        id="contact"
        className="py-24 sm:py-32 lg:py-36 border-b border-[#211813]/12 editorial-grain"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Details Column */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#777B60] mb-4">
                06. Contact & Location
              </p>
              <h2 className="font-display font-normal text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[0.98] tracking-[-0.02em] text-[#211813] text-balance">
                FIND KOVZ (CONCEPT).
              </h2>
              <p className="mt-4 font-sans text-sm text-[#211813]/75 leading-relaxed max-w-md">
                All location, contact, and social channels shown below are
                conceptual placeholders prepared for this portfolio
                demonstration.
              </p>

              <dl className="mt-10 divide-y divide-[#211813]/12 border-y border-[#211813]/12">
                <div className="py-5 flex items-start gap-4">
                  <MapPin className="w-4 h-4 text-[#777B60] mt-1 shrink-0" />
                  <div>
                    <dt className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#211813]/60">
                      Address (Placeholder)
                    </dt>
                    <dd className="mt-1 font-sans text-sm text-[#211813]">
                      [ Street Address & Architectural District Placeholder ]
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Clock className="w-4 h-4 text-[#777B60] mt-1 shrink-0" />
                  <div>
                    <dt className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#211813]/60">
                      Opening Hours (Conceptual)
                    </dt>
                    <dd className="mt-1 font-sans text-sm text-[#211813] tabular-nums">
                      Monday — Sunday · 07:30 — 23:00
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Mail className="w-4 h-4 text-[#777B60] mt-1 shrink-0" />
                  <div>
                    <dt className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#211813]/60">
                      Email (Placeholder)
                    </dt>
                    <dd className="mt-1 font-sans text-sm text-[#211813]">
                      hello@kovz-concept.example
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Phone className="w-4 h-4 text-[#777B60] mt-1 shrink-0" />
                  <div>
                    <dt className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#211813]/60">
                      Phone (Placeholder)
                    </dt>
                    <dd className="mt-1 font-sans text-sm text-[#211813] tabular-nums">
                      +000 0000 0000 (Placeholder)
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Instagram className="w-4 h-4 text-[#777B60] mt-1 shrink-0" />
                  <div>
                    <dt className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#211813]/60">
                      Instagram (Placeholder)
                    </dt>
                    <dd className="mt-1 font-sans text-sm text-[#211813]">
                      @kovz.concept (Placeholder Handle)
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Right Google Maps Integration Placeholder */}
            <div className="lg:col-span-7">
              <div className="relative bg-[#EAE2D6] border border-[#211813]/15 overflow-hidden aspect-[4/3] lg:aspect-[16/11] flex flex-col justify-between p-6 sm:p-8">
                {/* Architectural Grid Lines */}
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="kovz-map-grid"
                      width="48"
                      height="48"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 48 0 L 0 0 0 48"
                        fill="none"
                        stroke="#211813"
                        strokeWidth="0.6"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#kovz-map-grid)" />
                  <path
                    d="M -20 260 Q 220 210 460 250 T 920 190"
                    fill="none"
                    stroke="#777B60"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 280 -20 L 340 540"
                    fill="none"
                    stroke="#211813"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[10px] font-sans uppercase tracking-[0.24em] text-[#211813]/70 bg-[#F4EFE7]/90 px-3 py-1.5 border border-[#211813]/15">
                    Google Maps Integration Placeholder
                  </span>
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#211813]/60">
                    Demo Coordinates
                  </span>
                </div>

                {/* Centered Architectural Pin */}
                <div className="relative z-10 my-auto mx-auto flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-[#211813] text-[#F4EFE7] flex items-center justify-center shadow-lg">
                    <MapPin className="w-6 h-6 text-[#C8B9A5]" />
                  </div>
                  <div className="mt-3 bg-[#F4EFE7] border border-[#211813]/20 px-5 py-3 shadow-sm">
                    <BrandMark size="sm" tone="dark" />
                    <p className="mt-1 text-[11px] font-sans text-[#211813]/70">
                      Conceptual Map Pin · Replace with Live Google Maps Embed
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#211813]/15 text-[11px] font-sans text-[#211813]/75">
                  <span>Interactive Map Slot Ready for Production Coordinates</span>
                  <span className="uppercase tracking-[0.18em] text-[#777B60]">
                    KOVZ (CONCEPT)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section
        id="newsletter"
        className="py-20 sm:py-28 bg-[#EBE3D5] text-[#211813]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#777B60] mb-3">
                Journal & Seasonal Notes
              </p>
              <h2 className="font-display font-normal text-[clamp(2.1rem,4vw,3.6rem)] leading-[1] tracking-[-0.02em] text-[#211813] text-balance">
                GOOD THINGS ARE BREWING.
              </h2>
              <p className="mt-3 font-sans text-sm text-[#211813]/75 max-w-md">
                Occasional seasonal notes, new single-origin pours, and quiet
                gatherings from KOVZ (CONCEPT).
              </p>
            </div>

            <div className="lg:col-span-6">
              {newsletterSuccess ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#F4EFE7] border border-[#211813]/15 p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 shrink-0 bg-[#777B60] text-[#F4EFE7] flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display text-2xl text-[#211813]">
                      You’re on the list (Demo).
                    </p>
                    <p className="mt-1 text-xs font-sans text-[#211813]/75">
                      Subscribed <span className="font-medium">{newsletterEmail}</span>{' '}
                      in demonstration mode. No real email has been stored.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                      placeholder="Enter your email address"
                      aria-invalid={Boolean(newsletterError)}
                      className="flex-1 bg-[#F4EFE7] border border-[#211813]/20 px-5 py-4 text-sm text-[#211813] placeholder:text-[#211813]/45 focus:outline-none focus:border-[#211813] transition-colors"
                    />
                    <button
                      type="submit"
                      className="px-8 py-4 bg-[#211813] text-[#F4EFE7] text-[11px] font-sans font-semibold uppercase tracking-[0.22em] hover:bg-[#777B60] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#211813]"
                    >
                      Subscribe
                    </button>
                  </div>
                  {newsletterError && (
                    <p role="alert" className="mt-2 text-xs text-[#8C2D19]">
                      {newsletterError}
                    </p>
                  )}
                  <p className="mt-3 text-[11px] font-sans text-[#211813]/60">
                    Demonstration subscription · No spam, no live mailing list.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
