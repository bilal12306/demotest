'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Order', href: '/order' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-brew-espresso/90 backdrop-blur-xl border-b border-brew-caramel/10 shadow-luxury'
            : 'py-6'
        }`}
        role="banner"
      >
        <div className="container-brew flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex flex-col leading-none focus-visible:outline-none"
            aria-label="FOOD BREW — Home"
          >
            <span
              className="font-display font-black text-2xl tracking-[0.15em] text-gold-gradient transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #C98A3D, #D98C2B, #F0B848)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              FOOD BREW
            </span>
            <span className="font-ui text-[9px] tracking-[0.4em] text-brew-caramel/60 uppercase">
              Premium Fusion
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-5 py-2 font-ui text-sm tracking-[0.08em] uppercase transition-all duration-300 rounded-full ${
                  pathname === link.href
                    ? 'text-brew-caramel'
                    : 'text-brew-cream/60 hover:text-brew-cream'
                }`}
              >
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-brew-caramel/10 rounded-full border border-brew-caramel/20"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <MagneticButton>
              <Link
                href="/reservations"
                className="btn-primary text-xs px-6 py-3"
              >
                Reserve a Table
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-brew-caramel/20 text-brew-cream/70 hover:text-brew-caramel hover:border-brew-caramel/40 transition-all duration-300"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center"
            style={{
              background:
                'linear-gradient(135deg, #1F120B 0%, #3B2416 100%)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Close area */}
            <button
              className="absolute top-6 right-6 flex items-center justify-center w-10 h-10 rounded-full border border-brew-caramel/20 text-brew-cream/70"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>

            {/* Logo */}
            <div className="absolute top-6 left-6">
              <span
                className="font-display font-black text-xl tracking-widest"
                style={{
                  background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                FOOD BREW
              </span>
            </div>

            <nav className="flex flex-col items-center gap-2" role="navigation" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <Link
                    href={link.href}
                    className={`block py-3 px-8 font-display text-4xl font-bold tracking-tight transition-colors duration-300 text-center ${
                      pathname === link.href
                        ? 'text-brew-caramel'
                        : 'text-brew-cream/70 hover:text-brew-cream'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.5 }}
                className="mt-8"
              >
                <Link href="/reservations" className="btn-primary">
                  Reserve a Table
                </Link>
              </motion.div>
            </nav>

            {/* Decorative */}
            <div
              className="absolute bottom-0 left-0 right-0 h-px"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(201,138,61,0.3), transparent)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
