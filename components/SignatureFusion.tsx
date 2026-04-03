'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import SectionHeading from './ui/SectionHeading';

const PAIRINGS = [
  {
    dish: 'Spiced Royal Biryani',
    dishDesc: 'Basmati rice slow-cooked with saffron, whole spices, and tender protein',
    dishTag: 'CHEF\'S FAVOURITE',
    coffee: 'Cardamom Brew',
    coffeeDesc: 'Green cardamom steeped espresso with a honey-gilded crema',
    coffeeTag: 'SIGNATURE',
    dishColor: '#D4A96A',
    coffeeColor: '#8C4F24',
    accentColor: '#D98C2B',
    icon: '🍛',
    coffeeIcon: '☕',
  },
  {
    dish: 'Smoky Wagyu Burger',
    dishDesc: 'Double wagyu patty, truffle aioli, caramelised onion, brioche bun',
    dishTag: 'BESTSELLER',
    coffee: 'Dark Roast Reserve',
    coffeeDesc: 'Single-origin Ethiopian dark roast with notes of dark chocolate and oak',
    coffeeTag: 'BOLD',
    dishColor: '#8B3A1A',
    coffeeColor: '#1F0F06',
    accentColor: '#C98A3D',
    icon: '🍔',
    coffeeIcon: '☕',
  },
  {
    dish: 'Truffle Cream Pasta',
    dishDesc: 'Fresh pappardelle, wild mushroom ragù, aged parmesan, black truffle oil',
    dishTag: 'SEASONAL',
    coffee: 'Vanilla Silk Latte',
    coffeeDesc: 'Madagascan vanilla cold brew layered over silky oat milk foam',
    coffeeTag: 'SMOOTH',
    dishColor: '#E8C870',
    coffeeColor: '#C0946A',
    accentColor: '#8FAF6A',
    icon: '🍝',
    coffeeIcon: '🥛',
  },
  {
    dish: 'Velvet Chocolate Tart',
    dishDesc: 'Valrhona dark chocolate ganache, sea salt caramel, gold dust finish',
    dishTag: 'INDULGENT',
    coffee: 'Mocha Delight',
    coffeeDesc: 'Double espresso, Valrhona cocoa, steamed whole milk, bittersweet finish',
    coffeeTag: 'RICH',
    dishColor: '#C8503A',
    coffeeColor: '#3D1508',
    accentColor: '#A93F2D',
    icon: '🍮',
    coffeeIcon: '☕',
  },
];

function PairingCard({
  pairing,
  index,
}: {
  pairing: (typeof PAIRINGS)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative overflow-hidden rounded-3xl cursor-pointer"
      style={{
        background: 'linear-gradient(160deg, rgba(59,36,22,0.6) 0%, rgba(31,18,11,0.8) 100%)',
        border: '1px solid rgba(201, 138, 61, 0.12)',
      }}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${pairing.accentColor}15 0%, transparent 70%)`,
        }}
      />

      {/* Border glow on hover */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: `inset 0 0 0 1px ${pairing.accentColor}30`,
        }}
      />

      <div className="relative p-8">
        {/* Split visual bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
          style={{
            background: `linear-gradient(90deg, ${pairing.dishColor}, ${pairing.coffeeColor})`,
          }}
        />

        {/* Dish side */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-3">
            <span
              className="font-ui text-[9px] tracking-[0.3em] uppercase px-3 py-1 rounded-full border"
              style={{
                color: pairing.accentColor,
                borderColor: `${pairing.accentColor}40`,
                background: `${pairing.accentColor}10`,
              }}
            >
              {pairing.dishTag}
            </span>
            <span className="text-2xl" aria-hidden="true">
              {pairing.icon}
            </span>
          </div>

          <h3
            className="font-display text-2xl font-bold mb-2 text-brew-cream"
            style={{ letterSpacing: '-0.02em' }}
          >
            {pairing.dish}
          </h3>
          <p className="font-ui text-sm text-brew-cream/50 leading-relaxed">
            {pairing.dishDesc}
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-5">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-brew-caramel/20 to-transparent" />
          <div
            className="font-ui text-[9px] tracking-[0.3em] uppercase text-brew-caramel/50"
          >
            Pairs with
          </div>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-brew-caramel/20 to-transparent" />
        </div>

        {/* Coffee side */}
        <div>
          <div className="flex items-start justify-between mb-3">
            <span
              className="font-ui text-[9px] tracking-[0.3em] uppercase px-3 py-1 rounded-full"
              style={{
                color: '#C98A3D',
                background: 'rgba(201, 138, 61, 0.1)',
                border: '1px solid rgba(201, 138, 61, 0.2)',
              }}
            >
              {pairing.coffeeTag}
            </span>
            <span className="text-xl opacity-70" aria-hidden="true">
              {pairing.coffeeIcon}
            </span>
          </div>

          <h4
            className="font-display text-xl font-semibold mb-1.5 text-gold-gradient"
            style={{
              background: `linear-gradient(135deg, #C98A3D, ${pairing.accentColor})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {pairing.coffee}
          </h4>
          <p className="font-ui text-sm text-brew-cream/45 leading-relaxed">
            {pairing.coffeeDesc}
          </p>
        </div>

        {/* CTA */}
        <div className="mt-6 flex items-center gap-2 text-brew-caramel/50 group-hover:text-brew-caramel transition-colors duration-300">
          <span className="font-ui text-xs tracking-[0.15em] uppercase">
            Order this pairing
          </span>
          <ArrowRight
            size={12}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function SignatureFusion() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      id="signature-fusion"
      className="relative section-gap"
      aria-labelledby="fusion-heading"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 20% 50%, rgba(140, 79, 36, 0.08) 0%, transparent 60%)',
          }}
        />
      </div>

      <div className="container-brew relative z-10">
        <SectionHeading
          eyebrow="Curated Pairings"
          title={
            <>
              Food & Brew,{' '}
              <em className="not-italic text-gold-gradient" style={{
                background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Perfectly United
              </em>
            </>
          }
          subtitle="Every dish at FOOD BREW is thoughtfully paired with a signature brew — creating flavour harmonies that transcend ordinary dining."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-16">
          {PAIRINGS.map((pairing, i) => (
            <PairingCard key={i} pairing={pairing} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-center mt-14"
        >
          <Link href="/menu" className="btn-outline inline-flex">
            View Full Menu
            <ArrowRight size={14} className="ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
