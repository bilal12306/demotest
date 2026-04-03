'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChefHat, Coffee, Sparkles, Heart } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const FEATURES = [
  {
    icon: ChefHat,
    title: 'Chef-Crafted Signature Dishes',
    desc: 'Every plate is a canvas. Our executive chef brings years of Michelin-starred training to every signature dish — from aromatic biryanis to silky pasta perfections.',
    stat: '40+',
    statLabel: 'Signature Dishes',
    gradient: 'from-brew-cinnamon/20 to-brew-coffee/10',
    borderColor: '#8C4F24',
    iconColor: '#C98A3D',
  },
  {
    icon: Coffee,
    title: 'Artisan Coffee Blends',
    desc: 'Sourced from single-origin farms across Ethiopia, Colombia, and Java. Roasted in-house weekly. Brewed with precision. Served with pride.',
    stat: '18+',
    statLabel: 'Coffee Varieties',
    gradient: 'from-brew-espresso/30 to-brew-coffee/20',
    borderColor: '#3B2416',
    iconColor: '#D98C2B',
  },
  {
    icon: Sparkles,
    title: 'The Fusion Experience',
    desc: 'We pioneered the art of food-brew pairing — matching every dish with its perfect coffee counterpart for a dining experience that awakens every sense.',
    stat: '15+',
    statLabel: 'Signature Pairings',
    gradient: 'from-brew-caramel/15 to-brew-saffron/05',
    borderColor: '#C98A3D',
    iconColor: '#D98C2B',
  },
  {
    icon: Heart,
    title: 'Warm Premium Ambience',
    desc: 'A space designed to make every visit feel like a luxurious escape. Soft lighting, curated playlist, attentive service — your comfort is our craft.',
    stat: '4.9★',
    statLabel: 'Average Rating',
    gradient: 'from-brew-red/10 to-brew-cinnamon/10',
    borderColor: '#A93F2D',
    iconColor: '#C98A3D',
  },
];

export default function WhyFoodBrew() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="why-food-brew"
      className="relative section-gap"
      aria-labelledby="why-heading"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 80% 30%, rgba(201,138,61,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="container-brew relative z-10">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              Crafted for those who{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                demand more
              </span>
            </>
          }
          subtitle="FOOD BREW isn't just a restaurant. It's a deliberate experience — designed at every touchpoint to elevate your expectations of what dining can be."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>

        {/* Stats bar */}
        <StatBar />
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof FEATURES)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative overflow-hidden rounded-3xl p-8 cursor-default"
      style={{
        background: 'rgba(31, 18, 11, 0.6)',
        border: `1px solid ${feature.borderColor}20`,
        backdropFilter: 'blur(20px)',
      }}
      whileHover={{ y: -4 }}
    >
      {/* Hover gradient */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
        style={{
          background: `linear-gradient(135deg, ${feature.borderColor}10, transparent)`,
        }}
      />

      {/* Icon */}
      <motion.div
        className="relative mb-6"
        whileHover={{ scale: 1.05 }}
      >
        <div
          className="inline-flex items-center justify-center w-14 h-14 rounded-2xl"
          style={{
            background: `${feature.iconColor}15`,
            border: `1px solid ${feature.iconColor}25`,
          }}
        >
          <Icon
            size={24}
            style={{ color: feature.iconColor }}
            strokeWidth={1.5}
          />
        </div>
      </motion.div>

      {/* Content */}
      <h3 className="font-display text-xl font-bold text-brew-cream mb-3 relative">
        {feature.title}
      </h3>
      <p className="font-ui text-sm text-brew-cream/50 leading-relaxed relative mb-6">
        {feature.desc}
      </p>

      {/* Stat */}
      <div
        className="flex items-baseline gap-2 relative"
        style={{ borderTop: `1px solid ${feature.borderColor}15`, paddingTop: '1.25rem' }}
      >
        <span
          className="font-display text-3xl font-black"
          style={{
            background: `linear-gradient(135deg, ${feature.iconColor}, #D98C2B)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {feature.stat}
        </span>
        <span className="font-ui text-xs tracking-[0.15em] text-brew-cream/30 uppercase">
          {feature.statLabel}
        </span>
      </div>

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-24 h-24 opacity-5 rounded-bl-full"
        style={{ background: feature.iconColor }}
      />
    </motion.div>
  );
}

function StatBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  const stats = [
    { value: '12+', label: 'Years of Excellence' },
    { value: '50K+', label: 'Happy Guests' },
    { value: '3', label: 'Premium Locations' },
    { value: '100%', label: 'Fresh Ingredients' },
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px rounded-3xl overflow-hidden"
      style={{ background: 'rgba(201, 138, 61, 0.1)' }}
    >
      {stats.map((stat, i) => (
        <div
          key={i}
          className="flex flex-col items-center justify-center py-8 px-6 text-center"
          style={{ background: 'rgba(31, 18, 11, 0.8)' }}
        >
          <span
            className="font-display text-3xl md:text-4xl font-black mb-1"
            style={{
              background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {stat.value}
          </span>
          <span className="font-ui text-xs tracking-[0.15em] text-brew-cream/40 uppercase">
            {stat.label}
          </span>
        </div>
      ))}
    </motion.div>
  );
}
