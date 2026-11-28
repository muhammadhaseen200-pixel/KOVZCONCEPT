import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const TIME_SLOTS = [
  '09:00',
  '10:30',
  '12:00',
  '14:00',
  '16:30',
  '18:30',
  '20:00',
  '21:30',
];

export const ReservationsSection: React.FC = () => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    time: '18:30',
    guests: '2',
    requests: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(values.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!values.date) {
      next.date = 'Please select a preferred date.';
    } else if (values.date < todayStr) {
      next.date = 'Please choose today or an upcoming date.';
    }
    if (!values.time) {
      next.time = 'Please select a time slot.';
    }
    const guestCount = Number(values.guests);
    if (!guestCount || guestCount < 1 || guestCount > 12) {
      next.guests = 'Party size must be between 1 and 12 guests.';
    }
    return next;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setValues({
      fullName: '',
      email: '',
      phone: '',
      date: '',
      time: '18:30',
      guests: '2',
      requests: '',
    });
    setErrors({});
  };

  return (
    <section
      id="reservations"
      className="relative bg-[#171717] text-[#F4EFE7] py-24 sm:py-32 lg:py-40 editorial-grain-dark"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#C8B9A5] mb-4">
              05. Reservations · Table Request
            </p>
            <h2 className="font-display font-normal text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.98] tracking-[-0.02em] text-[#F4EFE7] text-balance">
              RESERVE YOUR CORNER AT KOVZ (CONCEPT).
            </h2>
            <p className="mt-6 font-sans text-sm sm:text-base text-[#C8B9A5] leading-relaxed max-w-md">
              Whether settling in for morning filter coffee or gathering with
              friends in the evening lounge, request your preferred table below.
            </p>

            <div className="mt-10 pt-8 border-t border-[#C8B9A5]/15 space-y-4">
              <BrandMark size="sm" tone="light" />
              <p className="text-xs font-sans text-[#C8B9A5]/75 leading-relaxed max-w-sm">
                Demonstration Notice: KOVZ (CONCEPT) is a conceptual portfolio
                experience. Submitting this form validates and previews your
                reservation locally without transmitting a real booking.
              </p>
            </div>
          </div>

          {/* Right Form or Confirmation Column */}
          <div className="lg:col-span-7 bg-[#211813] border border-[#C8B9A5]/15 p-6 sm:p-10 lg:p-12">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 bg-[#777B60] text-[#F4EFE7] flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#C8B9A5]">
                      Demonstration Confirmation
                    </p>
                    <h3 className="mt-1 font-display text-3xl sm:text-4xl text-[#F4EFE7]">
                      Table Request Previewed
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#C8B9A5]/15 text-sm font-sans">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C8B9A5]/70">
                      Guest Name
                    </span>
                    <span className="mt-1 block text-[#F4EFE7]">
                      {values.fullName}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C8B9A5]/70">
                      Party Size
                    </span>
                    <span className="mt-1 block text-[#F4EFE7] tabular-nums">
                      {values.guests}{' '}
                      {Number(values.guests) === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C8B9A5]/70">
                      Date & Time
                    </span>
                    <span className="mt-1 block text-[#F4EFE7] tabular-nums">
                      {values.date} · {values.time}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C8B9A5]/70">
                      Contact
                    </span>
                    <span className="mt-1 block text-[#F4EFE7] break-all">
                      {values.email} · {values.phone}
                    </span>
                  </div>
                  {values.requests.trim() && (
                    <div className="sm:col-span-2">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C8B9A5]/70">
                        Special Requests
                      </span>
                      <span className="mt-1 block text-[#C8B9A5]">
                        {values.requests}
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-xs font-sans text-[#C8B9A5]/80 leading-relaxed bg-[#171717]/60 border border-[#C8B9A5]/15 p-4">
                  Please note: KOVZ (CONCEPT) is a conceptual showcase with no
                  live reservation backend connected. No actual table reservation
                  has been placed.
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#C8B9A5]/40 text-[#F4EFE7] text-[11px] font-sans uppercase tracking-[0.2em] hover:bg-[#F4EFE7] hover:text-[#211813] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Submit Another Demo Request</span>
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-[11px] font-sans uppercase tracking-[0.2em] text-[#C8B9A5] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full bg-[#171717]/60 border border-[#C8B9A5]/25 px-4 py-3 text-sm text-[#F4EFE7] placeholder:text-[#C8B9A5]/40 focus:outline-none focus:border-[#F4EFE7] transition-colors"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E5A99B]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-[11px] font-sans uppercase tracking-[0.2em] text-[#C8B9A5] mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full bg-[#171717]/60 border border-[#C8B9A5]/25 px-4 py-3 text-sm text-[#F4EFE7] placeholder:text-[#C8B9A5]/40 focus:outline-none focus:border-[#F4EFE7] transition-colors"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E5A99B]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-[11px] font-sans uppercase tracking-[0.2em] text-[#C8B9A5] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+000 0000 0000"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full bg-[#171717]/60 border border-[#C8B9A5]/25 px-4 py-3 text-sm text-[#F4EFE7] placeholder:text-[#C8B9A5]/40 focus:outline-none focus:border-[#F4EFE7] transition-colors"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E5A99B]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Guests */}
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-[11px] font-sans uppercase tracking-[0.2em] text-[#C8B9A5] mb-2"
                    >
                      Number of Guests *
                    </label>
                    <select
                      id="res-guests"
                      value={values.guests}
                      onChange={(e) => handleChange('guests', e.target.value)}
                      className="w-full bg-[#171717]/80 border border-[#C8B9A5]/25 px-4 py-3 text-sm text-[#F4EFE7] focus:outline-none focus:border-[#F4EFE7] transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                        <option key={num} value={String(num)}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E5A99B]">
                        {errors.guests}
                      </p>
                    )}
                  </div>

                  {/* Date */}
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-[11px] font-sans uppercase tracking-[0.2em] text-[#C8B9A5] mb-2"
                    >
                      Date *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={todayStr}
                      value={values.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      className="w-full bg-[#171717]/60 border border-[#C8B9A5]/25 px-4 py-3 text-sm text-[#F4EFE7] focus:outline-none focus:border-[#F4EFE7] transition-colors [color-scheme:dark]"
                    />
                    {errors.date && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E5A99B]">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {/* Time */}
                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-[11px] font-sans uppercase tracking-[0.2em] text-[#C8B9A5] mb-2"
                    >
                      Time *
                    </label>
                    <select
                      id="res-time"
                      value={values.time}
                      onChange={(e) => handleChange('time', e.target.value)}
                      className="w-full bg-[#171717]/80 border border-[#C8B9A5]/25 px-4 py-3 text-sm text-[#F4EFE7] focus:outline-none focus:border-[#F4EFE7] transition-colors"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E5A99B]">
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label
                    htmlFor="res-requests"
                    className="block text-[11px] font-sans uppercase tracking-[0.2em] text-[#C8B9A5] mb-2"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="res-requests"
                    rows={3}
                    value={values.requests}
                    onChange={(e) => handleChange('requests', e.target.value)}
                    placeholder="Lounge seating preference, occasion notes, or accessibility details..."
                    className="w-full bg-[#171717]/60 border border-[#C8B9A5]/25 px-4 py-3 text-sm text-[#F4EFE7] placeholder:text-[#C8B9A5]/40 focus:outline-none focus:border-[#F4EFE7] transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-8 py-4 bg-[#F4EFE7] text-[#211813] text-[11px] font-sans font-semibold uppercase tracking-[0.22em] hover:bg-[#C8B9A5] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B9A5]"
                  >
                    Request Table (Demo)
                  </button>
                  <span className="text-[11px] font-sans text-[#C8B9A5]/65">
                    Demo interface · No real booking submitted
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
