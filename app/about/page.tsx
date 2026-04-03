import type { Metadata } from 'next';
import { generateMetadata } from '@/lib/seo';
import { AboutSection, CTASection, Footer } from '@/components/sections';

export const metadata: Metadata = generateMetadata({
  title: 'About Us',
  description:
    'The story behind FOOD BREW — a premium fusion dining experience born from a passion for bold cuisine and artisan coffee.',
  path: '/about',
});

const TEAM = [
  {
    name: 'Chef Adnan Karimi',
    role: 'Executive Chef & Founder',
    bio: 'Trained at Le Cordon Bleu and the Culinary Institute of America. Spent 12 years in Michelin-starred kitchens before founding FOOD BREW with a vision to make fine dining feel like home.',
    initials: 'AK',
    color: '#D4A96A',
  },
  {
    name: 'Sara Moreno',
    role: 'Head Barista & Coffee Director',
    bio: 'World Barista Championship finalist. A coffee obsessive with a palette honed across farms in Ethiopia, Colombia, and Yemen. She designs every coffee menu with the precision of a perfumer.',
    initials: 'SM',
    color: '#3B2416',
  },
  {
    name: 'James Whitmore',
    role: 'Pastry Chef',
    bio: 'Former pastry chef at The Dorchester, London. James brings European technique to FOOD BREW\'s dessert programme — building final acts that guests talk about for days.',
    initials: 'JW',
    color: '#C98A3D',
  },
  {
    name: 'Layla Hassan',
    role: 'Operations & Guest Experience',
    bio: 'Layla has spent 15 years in luxury hospitality. She ensures every visit to FOOD BREW is curated, warm, and effortless — from reservation to the moment you leave.',
    initials: 'LH',
    color: '#8C4F24',
  },
];

const VALUES = [
  {
    title: 'No Compromise',
    desc: 'Every ingredient, every technique, every service interaction is held to one standard: excellence.',
    icon: '◈',
  },
  {
    title: 'Genuine Warmth',
    desc: 'Premium doesn\'t mean distant. We believe luxury dining should feel like a generous welcome.',
    icon: '◉',
  },
  {
    title: 'Craft Over Convenience',
    desc: 'We grind, we brew, we slow-cook. Everything that can be made by hand, is made by hand.',
    icon: '◎',
  },
  {
    title: 'The Pairing Principle',
    desc: 'Food and coffee belong together. Every dish has a coffee counterpart. That is our founding philosophy.',
    icon: '◈',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at 40% 0%, rgba(140, 79, 36, 0.12) 0%, #1F120B 60%)',
        }}
      >
        <div className="container-brew text-center relative z-10">
          <span className="font-ui text-xs tracking-[0.35em] uppercase text-brew-caramel block mb-5">
            Our Story
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-brew-cream mb-6 leading-tight">
            The people behind
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              every perfect plate
            </span>
          </h1>
          <p
            className="font-body text-xl text-brew-cream/55 max-w-2xl mx-auto leading-relaxed"
            style={{ fontStyle: 'italic' }}
          >
            FOOD BREW began in a small kitchen with a singular belief: food and coffee deserve each other.
          </p>
        </div>
      </div>

      {/* Mission statement */}
      <section className="section-gap">
        <div className="container-brew max-w-4xl">
          <div
            className="rounded-4xl p-12 md:p-16 relative overflow-hidden"
            style={{
              background: 'rgba(59, 36, 22, 0.5)',
              border: '1px solid rgba(201, 138, 61, 0.15)',
            }}
          >
            <div
              className="absolute inset-0 rounded-4xl"
              style={{
                background: 'radial-gradient(ellipse at 30% 50%, rgba(201,138,61,0.07) 0%, transparent 70%)',
              }}
            />
            <div className="relative z-10">
              <div
                className="font-display text-6xl font-black mb-6 opacity-20"
                style={{ color: '#C98A3D', lineHeight: 1 }}
                aria-hidden
              >
                "
              </div>
              <p
                className="font-body text-2xl md:text-3xl text-brew-cream/80 leading-relaxed"
                style={{ fontStyle: 'italic' }}
              >
                FOOD BREW is where bold cuisine and crafted coffee come together. From rich biryani plates to velvety brews, every serving is designed to turn a meal into an experience.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ background: 'linear-gradient(135deg, #C98A3D, #8C4F24)', color: '#1F120B' }}
                  aria-hidden
                >
                  AK
                </div>
                <div>
                  <div className="font-ui text-sm font-semibold text-brew-cream">Chef Adnan Karimi</div>
                  <div className="font-ui text-xs text-brew-caramel/50">Founder & Executive Chef</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-gap">
        <div className="container-brew">
          <div className="text-center mb-14">
            <span className="font-ui text-xs tracking-[0.35em] uppercase text-brew-caramel block mb-5">
              What Drives Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brew-cream">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((v, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl"
                style={{
                  background: 'rgba(31, 18, 11, 0.6)',
                  border: '1px solid rgba(201, 138, 61, 0.08)',
                }}
              >
                <div className="text-2xl mb-4 text-brew-caramel" aria-hidden>{v.icon}</div>
                <h3 className="font-display text-xl font-bold text-brew-cream mb-3">{v.title}</h3>
                <p className="font-ui text-sm text-brew-cream/50 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-gap">
        <div className="container-brew">
          <div className="text-center mb-14">
            <span className="font-ui text-xs tracking-[0.35em] uppercase text-brew-caramel block mb-5">
              The Craft Behind the Table
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brew-cream">
              Meet the{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Team
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEAM.map((member, i) => (
              <div
                key={i}
                className="flex gap-6 p-7 rounded-3xl"
                style={{
                  background: 'rgba(59, 36, 22, 0.4)',
                  border: '1px solid rgba(201, 138, 61, 0.1)',
                }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex-shrink-0 flex items-center justify-center font-display text-xl font-black"
                  style={{ background: `${member.color}30`, color: member.color, border: `1px solid ${member.color}25` }}
                  aria-hidden
                >
                  {member.initials}
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-brew-cream mb-0.5">{member.name}</div>
                  <div
                    className="font-ui text-xs tracking-wider uppercase mb-3"
                    style={{ color: '#C98A3D' }}
                  >
                    {member.role}
                  </div>
                  <p className="font-ui text-sm text-brew-cream/45 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About section from home */}
      <AboutSection />

      {/* CTA */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </>
  );
}
