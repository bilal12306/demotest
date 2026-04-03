'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import SectionHeading from './ui/SectionHeading';

// ─── ABOUT SECTION ──────────────────────────────────────────────────────────
export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      id="about"
      className="relative section-gap"
      aria-labelledby="about-heading"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 70% 50%, rgba(140, 79, 36, 0.07) 0%, transparent 60%)',
        }}
      />

      <div className="container-brew relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
          >
            <span className="font-ui text-xs tracking-[0.3em] text-brew-caramel uppercase block mb-5">
              Our Story
            </span>
            <h2
              id="about-heading"
              className="font-display text-4xl md:text-5xl font-bold text-brew-cream mb-8 leading-tight"
            >
              Where bold cuisine
              <br />
              meets{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                crafted coffee
              </span>
            </h2>

            <div className="space-y-5">
              <p
                className="font-body text-xl text-brew-cream/70 leading-relaxed"
                style={{ fontStyle: 'italic' }}
              >
                FOOD BREW was born from a simple conviction: that great food and exceptional coffee should never exist in isolation. Each is a craft. Together, they become an experience.
              </p>
              <p className="font-ui text-sm text-brew-cream/50 leading-relaxed">
                From rich biryani plates steeped in generational spice knowledge to velvety espresso pulled from single-origin beans — every serving is designed to turn a meal into a memory.
              </p>
              <p className="font-ui text-sm text-brew-cream/50 leading-relaxed">
                We opened our doors with one principle: no compromise. The same principle that drives our kitchen, our baristas, and everyone who walks through our doors believing in the power of extraordinary food and brew.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <Link href="/about" className="btn-primary">
                Read Our Full Story
              </Link>
              <Link
                href="/reservations"
                className="font-ui text-sm text-brew-caramel/70 hover:text-brew-caramel transition-colors underline underline-offset-4"
              >
                Visit Us
              </Link>
            </div>
          </motion.div>

          {/* Right: Visual grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: 'The Kitchen', bg: '#D4A96A', height: 'h-56' },
              { label: 'The Brew Bar', bg: '#3B2416', height: 'h-40' },
              { label: 'The Ambiance', bg: '#8C4F24', height: 'h-40' },
              { label: 'The Craft', bg: '#C98A3D', height: 'h-56' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className={`rounded-2xl overflow-hidden relative ${item.height}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.7 }}
                style={{
                  background: `radial-gradient(ellipse at center, ${item.bg}60 0%, ${item.bg}20 100%)`,
                  border: '1px solid rgba(201,138,61,0.1)',
                }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute inset-0 flex items-end p-4">
                  <span className="font-ui text-xs tracking-[0.2em] uppercase text-brew-cream/40">
                    {item.label}
                  </span>
                </div>
                {/* Floating orb */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full opacity-30"
                  style={{ background: item.bg, filter: 'blur(20px)' }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: 'Rania Al-Hassan',
    role: 'Food Critic, Gourmet Weekly',
    text: 'FOOD BREW has redefined fusion dining. The cardamom brew alongside their biryani is a transcendent experience I recommend to anyone serious about flavour.',
    rating: 5,
    avatar: 'RA',
  },
  {
    name: 'James Whitmore',
    role: 'Coffee Enthusiast',
    text: 'The Gold Reserve Espresso is the finest I\'ve had outside of Naples. Rich, complex, and served with genuine warmth. This place is special.',
    rating: 5,
    avatar: 'JW',
  },
  {
    name: 'Priya Sharma',
    role: 'Restaurant Reviewer',
    text: 'Every detail — from the amuse-bouche to the espresso finish — is considered. FOOD BREW doesn\'t just feed you, it transports you.',
    rating: 5,
    avatar: 'PS',
  },
  {
    name: 'Marcus Chen',
    role: 'Regular Guest',
    text: 'I\'ve been coming every Thursday for eight months. My loyalty is earned simply by the truffle pasta, which is without equal in this city.',
    rating: 5,
    avatar: 'MC',
  },
  {
    name: 'Sophia Laurent',
    role: 'Interior Design Director',
    text: 'The space itself is breathtaking — warm, tactile, alive. It\'s the only restaurant where I forget my phone entirely. A gift.',
    rating: 5,
    avatar: 'SL',
  },
  {
    name: 'Ahmad Khalil',
    role: 'Hospitality Consultant',
    text: 'Service here sets the standard. Every member of staff embodies the FOOD BREW philosophy: attentive, knowledgeable, effortlessly warm.',
    rating: 5,
    avatar: 'AK',
  },
];

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[0] }) {
  return (
    <div
      className="flex-shrink-0 w-80 p-6 rounded-2xl"
      style={{
        background: 'rgba(59, 36, 22, 0.5)',
        border: '1px solid rgba(201, 138, 61, 0.12)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Quote mark */}
      <div
        className="font-display text-4xl font-black mb-4"
        style={{ color: 'rgba(201, 138, 61, 0.3)', lineHeight: 1 }}
        aria-hidden
      >
        "
      </div>

      <p className="font-body text-lg text-brew-cream/75 leading-relaxed mb-6" style={{ fontStyle: 'italic' }}>
        {t.text}
      </p>

      {/* Stars */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(t.rating)].map((_, i) => (
          <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#C98A3D" aria-hidden>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #C98A3D, #8C4F24)', color: '#1F120B' }}
          aria-hidden
        >
          {t.avatar}
        </div>
        <div>
          <div className="font-ui text-sm font-semibold text-brew-cream">{t.name}</div>
          <div className="font-ui text-xs text-brew-cream/40">{t.role}</div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS]; // For seamless marquee

  return (
    <section
      id="testimonials"
      className="relative section-gap overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-brew mb-14">
        <SectionHeading
          eyebrow="Guest Stories"
          title={
            <>
              Words from those who{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                know best
              </span>
            </>
          }
          subtitle="Over 50,000 guests have walked through our doors. Here's what some of them had to say."
          centered
        />
      </div>

      {/* Marquee row 1 */}
      <div className="relative" aria-hidden>
        <div
          className="flex gap-4"
          style={{
            animation: 'marquee 35s linear infinite',
            width: 'max-content',
          }}
        >
          {doubled.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>

        {/* Fade edges */}
        <div
          className="absolute top-0 left-0 bottom-0 w-32 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to right, #1F120B, transparent)' }}
        />
        <div
          className="absolute top-0 right-0 bottom-0 w-32 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to left, #1F120B, transparent)' }}
        />
      </div>

      {/* Row 2 — reverse */}
      <div className="relative mt-4" aria-hidden>
        <div
          className="flex gap-4"
          style={{
            animation: 'marquee-reverse 40s linear infinite',
            width: 'max-content',
          }}
        >
          {[...doubled].reverse().map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>

        <div
          className="absolute top-0 left-0 bottom-0 w-32 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to right, #1F120B, transparent)' }}
        />
        <div
          className="absolute top-0 right-0 bottom-0 w-32 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to left, #1F120B, transparent)' }}
        />
      </div>
    </section>
  );
}

// ─── CTA SECTION ─────────────────────────────────────────────────────────────
export function CTASection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      id="cta"
      className="relative section-gap overflow-hidden"
      aria-labelledby="cta-heading"
    >
      <div className="container-brew relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="relative overflow-hidden rounded-4xl p-12 md:p-20 text-center"
          style={{
            background: 'linear-gradient(135deg, #3B2416 0%, #1F120B 50%, #2A1A0E 100%)',
            border: '1px solid rgba(201, 138, 61, 0.2)',
          }}
        >
          {/* Animated background glow */}
          <motion.div
            className="absolute inset-0 rounded-4xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(201,138,61,0.12) 0%, transparent 70%)',
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Floating particles */}
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full opacity-30"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                background: '#C98A3D',
              }}
              animate={{
                y: [-10, -30, -10],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{
                duration: 3 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Content */}
          <div className="relative z-10">
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="font-ui text-xs tracking-[0.4em] uppercase text-brew-caramel block mb-6"
            >
              The Invitation
            </motion.span>

            <motion.h2
              id="cta-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="font-display text-4xl md:text-6xl font-bold text-brew-cream mb-6 leading-tight"
            >
              Ready to Taste
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #C98A3D, #D98C2B, #F0B848)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                the Fusion?
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="font-body text-xl text-brew-cream/60 mb-12 max-w-lg mx-auto leading-relaxed"
              style={{ fontStyle: 'italic' }}
            >
              Reserve your table for an evening you won't forget, or bring the FOOD BREW experience to you with our catering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-5"
            >
              <Link href="/reservations" className="btn-primary text-base px-10 py-4">
                Book Your Table
              </Link>
              <Link href="/order" className="btn-outline text-base px-10 py-4">
                Order Now
              </Link>
            </motion.div>

            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-12 flex items-center justify-center gap-8 flex-wrap"
            >
              {['No reservation fee', 'Instant confirmation', 'Modify anytime'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-brew-cream/30">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span className="font-ui text-xs tracking-wide">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
const FOOTER_LINKS = {
  Explore: [
    { label: 'Our Menu', href: '/menu' },
    { label: 'About Us', href: '/about' },
    { label: 'Signature Pairings', href: '/menu#pairings' },
    { label: 'The Experience', href: '/about#experience' },
  ],
  Visit: [
    { label: 'Reservations', href: '/reservations' },
    { label: 'Order Online', href: '/order' },
    { label: 'Catering', href: '/order#catering' },
    { label: 'Events', href: '/contact#events' },
  ],
  Connect: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'Press', href: '/contact#press' },
  ],
};

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1F120B 0%, #0D0806 100%)' }}
      role="contentinfo"
    >
      {/* Top border */}
      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(201,138,61,0.3), transparent)',
        }}
      />

      <div className="container-brew py-20">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <span
                className="font-display font-black text-3xl tracking-[0.15em]"
                style={{
                  background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                FOOD BREW
              </span>
              <div className="font-ui text-[9px] tracking-[0.4em] text-brew-caramel/40 uppercase mt-0.5">
                Premium Fusion
              </div>
            </div>

            <p className="font-ui text-sm text-brew-cream/40 leading-relaxed max-w-xs mb-8">
              Where bold cuisine meets artisan coffee. Crafted for those who believe dining should be extraordinary.
            </p>

            {/* Hours */}
            <div className="space-y-2">
              <div className="font-ui text-xs tracking-[0.2em] uppercase text-brew-caramel/60 mb-3">
                Hours
              </div>
              {[
                { days: 'Mon – Thu', hours: '11:00 – 22:00' },
                { days: 'Fri – Sat', hours: '11:00 – 23:30' },
                { days: 'Sunday', hours: '12:00 – 21:00' },
              ].map(({ days, hours }) => (
                <div key={days} className="flex justify-between font-ui text-xs text-brew-cream/35 max-w-[220px]">
                  <span>{days}</span>
                  <span>{hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <div className="font-ui text-xs tracking-[0.25em] uppercase text-brew-caramel/60 mb-6">
                {category}
              </div>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="font-ui text-sm text-brew-cream/40 hover:text-brew-caramel transition-colors duration-300"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div
          className="mt-16 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ borderTop: '1px solid rgba(201, 138, 61, 0.08)' }}
        >
          {[
            { label: 'Location', value: '14 Artisan Quarter, The Bazaar District' },
            { label: 'Reservations', value: '+1 (555) 326-2739' },
            { label: 'Email', value: 'hello@foodbrew.com' },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="font-ui text-[9px] tracking-[0.3em] uppercase text-brew-caramel/40 mb-1">
                {label}
              </div>
              <div className="font-ui text-sm text-brew-cream/50">{value}</div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(201, 138, 61, 0.06)' }}
        >
          <div className="font-ui text-xs text-brew-cream/25 tracking-wide">
            © {new Date().getFullYear()} FOOD BREW. All rights reserved. Crafted with passion.
          </div>

          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="font-ui text-xs text-brew-cream/25 hover:text-brew-caramel/60 transition-colors duration-300"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Background decorative */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-[0.02]"
        style={{ background: '#C98A3D', filter: 'blur(80px)' }}
      />
    </footer>
  );
}
