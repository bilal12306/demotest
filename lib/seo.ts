import type { Metadata } from 'next';

const BASE_URL = 'https://foodbrew.com';

interface PageSEOProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export function generateMetadata({
  title,
  description,
  path = '',
  image = '/images/og-image.jpg',
  noIndex = false,
}: PageSEOProps = {}): Metadata {
  const fullTitle = title
    ? `${title} | FOOD BREW`
    : 'FOOD BREW — Where Gourmet Food Meets Signature Brew';

  const fullDescription =
    description ||
    'A premium fusion dining experience where chef-crafted gourmet dishes meet artisan specialty coffee. Reserve your table or order online at FOOD BREW.';

  const url = `${BASE_URL}${path}`;
  const imageUrl = `${BASE_URL}${image}`;

  return {
    title: fullTitle,
    description: fullDescription,
    metadataBase: new URL(BASE_URL),
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url,
      siteName: 'FOOD BREW',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: [imageUrl],
      site: '@foodbrew',
    },
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

// ─── JSON-LD SCHEMA ──────────────────────────────────────────────────────────

export function restaurantSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'FOOD BREW',
    description:
      'A premium fusion dining experience where gourmet food meets artisan coffee.',
    url: BASE_URL,
    telephone: '+15553262739',
    email: 'hello@foodbrew.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14 Artisan Quarter',
      addressLocality: 'The Bazaar District',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '11:00',
        closes: '22:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday', 'Saturday'],
        opens: '11:00',
        closes: '23:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday'],
        opens: '12:00',
        closes: '21:00',
      },
    ],
    servesCuisine: ['Fusion', 'Specialty Coffee', 'Contemporary'],
    priceRange: '$$',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '2840',
    },
  };
}
