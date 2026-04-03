'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Footer } from '@/components/sections';
import { Calendar, Clock, Users, ChevronDown } from 'lucide-react';

const TIME_SLOTS = [
  '11:30', '12:00', '12:30', '13:00', '13:30', '14:00',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00',
];

const PARTY_SIZES = ['1–2', '3–4', '5–6', '7–8', '9–10', '10+'];

export default function ReservationsPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    occasion: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date || !form.time || !form.guests) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <div
        className="relative pt-40 pb-20 overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(201,138,61,0.1) 0%, #1F120B 55%)',
        }}
      >
        <div className="container-brew text-center relative z-10">
          <span className="font-ui text-xs tracking-[0.35em] uppercase text-brew-caramel block mb-5">
            Join Us
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-brew-cream mb-6 leading-tight">
            Reserve Your{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Table
            </span>
          </h1>
          <p
            className="font-body text-xl text-brew-cream/55 max-w-xl mx-auto"
            style={{ fontStyle: 'italic' }}
          >
            Secure your seat for an evening of extraordinary food and brew. Complimentary confirmation within minutes.
          </p>
        </div>
      </div>

      {/* Form */}
      <section className="section-gap">
        <div className="container-brew max-w-2xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div
                className="w-20 h-20 rounded-full mx-auto mb-8 flex items-center justify-center"
                style={{ background: 'rgba(143, 175, 106, 0.15)', border: '1px solid rgba(143, 175, 106, 0.3)' }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8FAF6A" strokeWidth="2" aria-hidden>
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h2 className="font-display text-4xl font-bold text-brew-cream mb-4">
                Reservation Confirmed!
              </h2>
              <p className="font-ui text-brew-cream/50 mb-2">
                Thank you, {form.name}. Your table is reserved.
              </p>
              <p className="font-ui text-sm text-brew-cream/35 mb-10">
                We've sent a confirmation to {form.email}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-outline"
              >
                Make Another Reservation
              </button>
            </motion.div>
          ) : (
            <div
              className="p-8 md:p-12 rounded-4xl"
              style={{
                background: 'rgba(59, 36, 22, 0.4)',
                border: '1px solid rgba(201, 138, 61, 0.12)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <div className="space-y-6">
                {/* Name + Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <InputField
                    label="Full Name"
                    name="name"
                    placeholder="Adnan Karimi"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                  <InputField
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Phone */}
                <InputField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={handleChange}
                />

                {/* Date + Time + Guests */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <InputField
                    label="Date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    icon={<Calendar size={14} />}
                    required
                  />

                  <div>
                    <label className="block font-ui text-xs tracking-[0.15em] uppercase text-brew-cream/50 mb-2">
                      Time <span className="text-brew-caramel">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl text-sm appearance-none"
                        style={{
                          background: 'rgba(31, 18, 11, 0.8)',
                          border: '1px solid rgba(201, 138, 61, 0.15)',
                          color: form.time ? '#F6E7D8' : 'rgba(246, 231, 216, 0.3)',
                          fontFamily: 'Inter, sans-serif',
                        }}
                        aria-label="Select time slot"
                      >
                        <option value="" disabled>Select time</option>
                        {TIME_SLOTS.map((t) => (
                          <option key={t} value={t} style={{ background: '#1F120B' }}>
                            {t}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-brew-caramel/50 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block font-ui text-xs tracking-[0.15em] uppercase text-brew-cream/50 mb-2">
                      Guests <span className="text-brew-caramel">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl text-sm appearance-none"
                        style={{
                          background: 'rgba(31, 18, 11, 0.8)',
                          border: '1px solid rgba(201, 138, 61, 0.15)',
                          color: form.guests ? '#F6E7D8' : 'rgba(246, 231, 216, 0.3)',
                          fontFamily: 'Inter, sans-serif',
                        }}
                        aria-label="Select party size"
                      >
                        <option value="" disabled>Party size</option>
                        {PARTY_SIZES.map((s) => (
                          <option key={s} value={s} style={{ background: '#1F120B' }}>
                            {s} people
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-brew-caramel/50 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Occasion */}
                <div>
                  <label className="block font-ui text-xs tracking-[0.15em] uppercase text-brew-cream/50 mb-2">
                    Occasion (optional)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Birthday', 'Anniversary', 'Business Dinner', 'Date Night', 'Celebration', 'Other'].map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, occasion: p.occasion === occ ? '' : occ }))}
                        className="px-4 py-2 rounded-full font-ui text-xs transition-all duration-200"
                        style={{
                          background: form.occasion === occ ? 'linear-gradient(135deg, #C98A3D, #D98C2B)' : 'rgba(31,18,11,0.8)',
                          color: form.occasion === occ ? '#1F120B' : 'rgba(246,231,216,0.5)',
                          border: form.occasion === occ ? 'none' : '1px solid rgba(201,138,61,0.15)',
                        }}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block font-ui text-xs tracking-[0.15em] uppercase text-brew-cream/50 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Dietary requirements, accessibility needs, special arrangements..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl text-sm resize-none"
                    style={{
                      background: 'rgba(31, 18, 11, 0.8)',
                      border: '1px solid rgba(201, 138, 61, 0.15)',
                      color: '#F6E7D8',
                      fontFamily: 'Inter, sans-serif',
                      outline: 'none',
                    }}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="btn-primary w-full text-base py-4"
                  aria-label="Confirm reservation"
                >
                  Confirm Reservation
                </button>

                <p className="font-ui text-xs text-brew-cream/25 text-center">
                  No payment required. Free cancellation up to 2 hours before.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

// ─── INPUT FIELD ─────────────────────────────────────────────────────────────
function InputField({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  required,
  icon,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block font-ui text-xs tracking-[0.15em] uppercase text-brew-cream/50 mb-2"
      >
        {label} {required && <span className="text-brew-caramel">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-brew-caramel/40 pointer-events-none">
            {icon}
          </div>
        )}
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200"
          style={{
            background: 'rgba(31, 18, 11, 0.8)',
            border: '1px solid rgba(201, 138, 61, 0.15)',
            color: '#F6E7D8',
            fontFamily: 'Inter, sans-serif',
            outline: 'none',
            paddingLeft: icon ? '2.5rem' : '1rem',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'rgba(201, 138, 61, 0.4)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(201, 138, 61, 0.15)';
          }}
        />
      </div>
    </div>
  );
}
