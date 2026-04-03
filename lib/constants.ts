// ─── BRAND ───────────────────────────────────────────────────────────────────

export const BRAND = {
  name: 'FOOD BREW',
  tagline: 'Where Gourmet Food Meets Signature Brew',
  description:
    'A premium fusion of rich flavors, handcrafted dishes, and unforgettable coffee moments.',
  founded: 2012,
  locations: 3,
  guests: '50,000+',
} as const;

// ─── COLORS ──────────────────────────────────────────────────────────────────

export const COLORS = {
  espresso: '#1F120B',
  coffee: '#3B2416',
  cinnamon: '#8C4F24',
  caramel: '#C98A3D',
  saffron: '#D98C2B',
  cream: '#F6E7D8',
  beige: '#EBD3B1',
  white: '#FFF8F1',
  red: '#A93F2D',
  pistachio: '#8FAF6A',
} as const;

// ─── NAV ─────────────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Order', href: '/order' },
  { label: 'Contact', href: '/contact' },
] as const;

// ─── SOCIAL ──────────────────────────────────────────────────────────────────

export const SOCIAL = [
  { label: 'Instagram', href: 'https://instagram.com/foodbrew', icon: 'instagram' },
  { label: 'Facebook', href: 'https://facebook.com/foodbrew', icon: 'facebook' },
  { label: 'Twitter', href: 'https://twitter.com/foodbrew', icon: 'twitter' },
] as const;

// ─── CONTACT ─────────────────────────────────────────────────────────────────

export const CONTACT = {
  address: '14 Artisan Quarter, The Bazaar District',
  phone: '+1 (555) 326-2739',
  email: 'hello@foodbrew.com',
  hours: {
    weekday: '11:00 – 22:00',
    weekend: '11:00 – 23:30',
    sunday: '12:00 – 21:00',
  },
} as const;

// ─── 3D MODEL PATHS ──────────────────────────────────────────────────────────
// Swap with real GLB/GLTF paths when assets are ready

export const MODEL_PATHS = {
  biryani: '/models/biryani.glb',
  burger: '/models/burger.glb',
  pasta: '/models/pasta.glb',
  pizza: '/models/pizza.glb',
  grill: '/models/grill.glb',
  dessert: '/models/dessert.glb',
  espresso: '/models/coffee-cup.glb',
  cappuccino: '/models/cappuccino.glb',
  latte: '/models/latte.glb',
  mocha: '/models/mocha.glb',
  coffeBean: '/models/coffee-bean.glb',
} as const;

// ─── SEO ─────────────────────────────────────────────────────────────────────

export const SEO_DEFAULTS = {
  title: 'FOOD BREW — Where Gourmet Food Meets Signature Brew',
  description:
    'A premium fusion dining experience where chef-crafted gourmet dishes meet artisan specialty coffee. Reserve your table or order online at FOOD BREW.',
  ogImage: '/images/og-image.jpg',
  twitterHandle: '@foodbrew',
} as const;

// ─── PERFORMANCE ─────────────────────────────────────────────────────────────

export const PERF = {
  // Reduced particle counts for mobile
  MOBILE_PARTICLE_MULTIPLIER: 0.4,
  // Orbit radius sizes
  DISH_ORBIT_RADIUS: 1.8,
  COFFEE_ORBIT_RADIUS: 1.6,
  // Orbit speeds (radians per second)
  DISH_ORBIT_SPEED: 0.18, // anti-clockwise (negative applied in component)
  COFFEE_ORBIT_SPEED: 0.15, // clockwise (positive)
} as const;
