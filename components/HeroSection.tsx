'use client';

import { useRef, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';
import MagneticButton from './ui/MagneticButton';

const DishOrbit = dynamic(() => import('./DishOrbit'), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

const CoffeeOrbit = dynamic(() => import('./CoffeeOrbit'), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.9,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Mouse parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 10;

      document.documentElement.style.setProperty('--mouse-x', `${x}px`);
      document.documentElement.style.setProperty('--mouse-y', `${y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background layers */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 60% 40%, #3B2416 0%, #1F120B 50%, #0D0806 100%)',
          }}
        />

        {/* Coffee bean silhouettes */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-5"
            style={{
              width: `${200 + i * 80}px`,
              height: `${280 + i * 110}px`,
              left: `${[10, 70, 30, 80, 50][i]}%`,
              top: `${[20, 60, 80, 10, 45][i]}%`,
              background: '#8C4F24',
              filter: 'blur(30px)',
              transform: `rotate(${[20, -15, 30, -20, 10][i]}deg)`,
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.04, 0.07, 0.04],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 1.2,
            }}
          />
        ))}

        {/* Ambient glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(201,138,61,0.06) 0%, transparent 60%)',
          }}
        />

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{
            background: 'linear-gradient(to bottom, transparent, #1F120B)',
          }}
        />
      </div>

      {/* Steam wisps */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-1/3 opacity-20"
            style={{
              left: `${25 + i * 15}%`,
              width: '2px',
              height: '80px',
              background: 'linear-gradient(to top, rgba(246,231,216,0.6), transparent)',
              borderRadius: '4px',
            }}
            animate={{
              y: [-10, -60],
              opacity: [0.2, 0],
              scaleX: [1, 1.5],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: 'easeOut',
              delay: i * 0.8,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative z-10 container-brew w-full pt-28 pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 items-center min-h-[80vh]">

          {/* LEFT: Text content */}
          <div className="flex flex-col justify-center">

            {/* Eyebrow */}
            <motion.div
              custom={0}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-3 mb-8"
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} className="fill-brew-caramel text-brew-caramel" />
                ))}
              </div>
              <span className="font-ui text-xs tracking-[0.3em] text-brew-caramel uppercase">
                Premium Fusion Dining
              </span>
            </motion.div>

            {/* Main heading */}
            <div className="overflow-hidden mb-6">
              <motion.h1
                custom={1}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="font-display text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight"
              >
                Where{' '}
                <em
                  className="not-italic"
                  style={{
                    background: 'linear-gradient(135deg, #C98A3D, #D98C2B, #F0B848)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Gourmet
                </em>
                <br />
                Food Meets
                <br />
                <em
                  className="not-italic"
                  style={{
                    background: 'linear-gradient(135deg, #F6E7D8, #EBD3B1)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Signature Brew
                </em>
              </motion.h1>
            </div>

            {/* Subheading */}
            <motion.p
              custom={2}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="font-body text-xl md:text-2xl text-brew-cream/60 leading-relaxed mb-10 max-w-md"
              style={{ fontStyle: 'italic' }}
            >
              A premium fusion of rich flavors, handcrafted dishes, and unforgettable coffee moments — all in one place.
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={3}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4 mb-12"
            >
              <MagneticButton>
                <Link href="/menu" className="btn-primary group">
                  <span>Explore Menu</span>
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link href="/reservations" className="btn-outline">
                  Reserve a Table
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Microtext */}
            <motion.div
              custom={4}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 font-ui text-xs tracking-[0.25em] text-brew-cream/30 uppercase"
            >
              <span>Freshly brewed</span>
              <span className="w-1 h-1 rounded-full bg-brew-caramel/40" />
              <span>Chef-crafted</span>
              <span className="w-1 h-1 rounded-full bg-brew-caramel/40" />
              <span>Premium experience</span>
            </motion.div>

            {/* Coffee orbit — left side */}
            <div className="lg:hidden mt-12 h-[320px] relative">
              <Suspense fallback={null}>
                <CoffeeOrbit />
              </Suspense>
            </div>
          </div>

          {/* RIGHT: 3D Orbit Systems */}
          <div className="relative hidden lg:block">
            {/* Dish orbit */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative h-[600px]"
            >
              <Suspense fallback={null}>
                <DishOrbit />
              </Suspense>

              {/* Center glow */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse, rgba(201,138,61,0.15) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }}
              />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Coffee orbit desktop — left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[280px] h-[560px] hidden xl:block z-5 pointer-events-none"
        style={{ left: '-60px' }}
      >
        <Suspense fallback={null}>
          <CoffeeOrbit />
        </Suspense>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-ui text-xs tracking-[0.3em] text-brew-cream/30 uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-brew-cream/15 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-brew-caramel/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
