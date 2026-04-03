import type { Metadata } from 'next';
import { generateMetadata } from '@/lib/seo';
import { CTASection, Footer } from '@/components/sections';

export const metadata: Metadata = generateMetadata({
  title: 'Order Online & Catering',
  description:
    'Order FOOD BREW online for pickup or delivery, or enquire about our premium catering service for events, corporate gatherings, and celebrations.',
  path: '/order',
});

const CATERING_PACKAGES = [
  {
    name: 'The Gathering',
    guests: '10–30',
    desc: 'Ideal for intimate gatherings, office lunches, and small celebrations. Includes a curated selection of 6 signature dishes and 3 brew stations.',
    price: 'From $45 / person',
    includes: ['6 signature dishes', '3 brew stations', 'Dedicated server', 'Premium tableware', 'Setup & cleanup'],
    highlight: false,
  },
  {
    name: 'The Grand Feast',
    guests: '30–100',
    desc: 'The full FOOD BREW experience, delivered to your venue. Full menu selection, live brew station, and dedicated event concierge.',
    price: 'From $70 / person',
    includes: ['Full menu selection', 'Live espresso bar', 'Event concierge', 'Custom menu cards', 'Setup, service & cleanup', 'Dietary accommodation'],
    highlight: true,
  },
  {
    name: 'Corporate Brew',
    guests: 'Custom',
    desc: 'Tailored for corporate events, brand activations, and boardroom lunches. Includes FOOD BREW branding, digital menus, and dedicated staff.',
    price: 'Custom quote',
    includes: ['Fully bespoke menu', 'Branded experience', 'A/V coordination', 'Staff in branded attire', 'Custom packaging', 'Flexible timings'],
    highlight: false,
  },
];

export default function OrderPage() {
  return (
    <>
      {/* Hero */}
      <div
        className="relative pt-40 pb-20"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(140, 79, 36, 0.12) 0%, #1F120B 60%)',
        }}
      >
        <div className="container-brew text-center">
          <span className="font-ui text-xs tracking-[0.35em] uppercase text-brew-caramel block mb-5">
            Bring FOOD BREW to You
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-brew-cream mb-6 leading-tight">
            Order &{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Catering
            </span>
          </h1>
          <p
            className="font-body text-xl text-brew-cream/55 max-w-2xl mx-auto"
            style={{ fontStyle: 'italic' }}
          >
            Whether you're ordering for yourself or hosting an event for hundreds, FOOD BREW brings the same uncompromising quality to you.
          </p>
        </div>
      </div>

      {/* Online order options */}
      <section className="section-gap">
        <div className="container-brew">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-brew-cream mb-4">Online Ordering</h2>
            <p className="font-ui text-sm text-brew-cream/45 max-w-lg mx-auto">
              Pick up or get it delivered. Full menu available seven days a week.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                title: 'Click & Collect',
                desc: 'Order ahead and skip the queue. Ready in 20–30 minutes. Perfect temperature guaranteed.',
                icon: '🛍',
                action: 'Order for Pickup',
                color: '#C98A3D',
              },
              {
                title: 'Home Delivery',
                desc: 'We deliver within a 10km radius. Arriving fresh in our insulated premium packaging.',
                icon: '🚗',
                action: 'Order for Delivery',
                color: '#D98C2B',
              },
            ].map((opt) => (
              <div
                key={opt.title}
                className="p-8 rounded-3xl text-center"
                style={{
                  background: 'rgba(59, 36, 22, 0.4)',
                  border: '1px solid rgba(201, 138, 61, 0.1)',
                }}
              >
                <div className="text-4xl mb-5" aria-hidden>{opt.icon}</div>
                <h3 className="font-display text-2xl font-bold text-brew-cream mb-3">{opt.title}</h3>
                <p className="font-ui text-sm text-brew-cream/45 leading-relaxed mb-8">{opt.desc}</p>
                <button
                  className="btn-primary w-full"
                  style={{ background: `linear-gradient(135deg, ${opt.color}, #8C4F24)` }}
                  aria-label={opt.action}
                >
                  {opt.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catering packages */}
      <section id="catering" className="section-gap">
        <div className="container-brew">
          <div className="text-center mb-14">
            <span className="font-ui text-xs tracking-[0.35em] uppercase text-brew-caramel block mb-5">
              Events & Occasions
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brew-cream">
              Catering{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Packages
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CATERING_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="relative p-8 rounded-3xl flex flex-col"
                style={{
                  background: pkg.highlight
                    ? 'linear-gradient(160deg, rgba(201,138,61,0.12), rgba(59,36,22,0.7))'
                    : 'rgba(31, 18, 11, 0.6)',
                  border: pkg.highlight
                    ? '1px solid rgba(201, 138, 61, 0.3)'
                    : '1px solid rgba(201, 138, 61, 0.08)',
                }}
              >
                {pkg.highlight && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full font-ui text-xs font-bold tracking-widest uppercase"
                    style={{ background: 'linear-gradient(135deg, #C98A3D, #D98C2B)', color: '#1F120B' }}
                  >
                    Most Popular
                  </div>
                )}

                <div className="mb-2">
                  <h3 className="font-display text-2xl font-bold text-brew-cream">{pkg.name}</h3>
                  <div className="font-ui text-xs text-brew-caramel mt-1 tracking-wider">
                    {pkg.guests} guests
                  </div>
                </div>

                <p className="font-ui text-sm text-brew-cream/45 leading-relaxed mb-6">{pkg.desc}</p>

                <ul className="space-y-2 mb-8 flex-1">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 font-ui text-sm text-brew-cream/60">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C98A3D" strokeWidth="2.5" aria-hidden>
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mb-5">
                  <div
                    className="font-display text-xl font-bold"
                    style={{
                      background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {pkg.price}
                  </div>
                </div>

                <a
                  href="/contact"
                  className={pkg.highlight ? 'btn-primary text-center' : 'btn-outline text-center'}
                >
                  Get a Quote
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </>
  );
}
