import type { Metadata } from 'next';
import { generateMetadata } from '@/lib/seo';
import FeaturedMenu from '@/components/FeaturedMenu';
import { CTASection } from '@/components/sections';
import { Footer } from '@/components/sections';

export const metadata: Metadata = generateMetadata({
  title: 'Our Menu',
  description:
    'Explore the full FOOD BREW menu — chef-crafted main dishes, signature coffee brews, decadent desserts, and exclusive fusion combos.',
  path: '/menu',
});

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <div
        className="relative pt-36 pb-20 overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(140, 79, 36, 0.15) 0%, #1F120B 60%)',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 50%, rgba(201,138,61,0.04) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(59,36,22,0.2) 0%, transparent 50%)',
          }}
        />

        <div className="container-brew text-center relative z-10">
          <span className="font-ui text-xs tracking-[0.35em] uppercase text-brew-caramel block mb-5">
            What We Serve
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-brew-cream mb-6 leading-tight">
            The{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              FOOD BREW
            </span>{' '}
            Menu
          </h1>
          <p className="font-body text-xl text-brew-cream/55 max-w-2xl mx-auto leading-relaxed" style={{ fontStyle: 'italic' }}>
            Every item is crafted to stand alone and pair beautifully. From first sip to final bite.
          </p>
        </div>
      </div>

      {/* Full menu */}
      <FeaturedMenu />

      {/* CTA */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </>
  );
}
