# 🍛☕ FOOD BREW — Premium Fusion Dining Website

A cinematic, $10K+ custom web experience for the FOOD BREW brand.  
Built with Next.js 14, Three.js/R3F, Framer Motion, GSAP, and Tailwind CSS.

---

## ✨ Features

- **Cinematic Intro Sequence** — Full-screen GSAP-orchestrated intro with 3D biryani reveal, coffee pour transformation, logo emergence, and hyphen split animation
- **3D Orbit Systems** — React Three Fiber dish orbit (anti-clockwise) and coffee flavor orbit (clockwise) with hover tooltips and depth scaling
- **Interactive 3D Carousel** — Draggable/swipeable carousel with 3D depth and auto-highlighting
- **Smooth Scroll** — Lenis-powered buttery smooth scrolling
- **Framer Motion** — Section reveals, stagger animations, magnetic buttons, card tilts
- **6 Full Pages** — Home, Menu, About, Reservations, Order/Catering, Contact
- **SEO Optimized** — Meta tags, Open Graph, Twitter cards, JSON-LD schema
- **Accessible** — Skip intro, keyboard nav, focus states, reduced-motion support
- **Performance** — Dynamic imports, Suspense boundaries, mobile-reduced particles

---

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/yourname/food-brew.git
cd food-brew

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📁 Project Structure

```
food-brew/
├── app/
│   ├── layout.tsx          # Root layout: fonts, SEO, Navbar, SmoothScroll
│   ├── page.tsx            # Home page assembling all sections
│   ├── globals.css         # Design tokens, global styles, animations
│   ├── menu/page.tsx
│   ├── about/page.tsx
│   ├── reservations/page.tsx
│   ├── order/page.tsx
│   └── contact/page.tsx
│
├── components/
│   ├── IntroScene.tsx      # Cinematic intro with GSAP + R3F
│   ├── Navbar.tsx          # Sticky navbar with mobile menu
│   ├── HeroSection.tsx     # Hero with parallax and orbit systems
│   ├── DishOrbit.tsx       # Anti-clockwise 3D dish orbit (R3F)
│   ├── CoffeeOrbit.tsx     # Clockwise 3D coffee flavor orbit (R3F)
│   ├── SignatureFusion.tsx # Dish+coffee pairing cards
│   ├── WhyFoodBrew.tsx     # Feature cards with stats
│   ├── FeaturedMenu.tsx    # Filterable menu with cards
│   ├── ThreeCarousel.tsx   # Interactive 3D carousel
│   ├── sections.tsx        # AboutSection, Testimonials, CTASection, Footer
│   ├── AboutSection.tsx    # Re-export
│   ├── Testimonials.tsx    # Re-export
│   ├── CTASection.tsx      # Re-export
│   ├── Footer.tsx          # Re-export
│   ├── SmoothScrollProvider.tsx
│   ├── BackgroundParticles.tsx
│   │
│   └── ui/
│       ├── SectionHeading.tsx
│       ├── MagneticButton.tsx
│       └── CursorGlow.tsx
│
├── lib/
│   ├── animations.ts       # Framer Motion variants + GSAP presets
│   ├── constants.ts        # Brand data, colors, model paths
│   ├── seo.ts              # Metadata helpers + JSON-LD schema
│   └── utils.ts            # cn(), lerp(), device detection
│
├── public/
│   ├── images/             # og-image.jpg, favicon, etc.
│   ├── models/             # GLB/GLTF assets (see swap guide below)
│   └── icons/
│
├── tailwind.config.ts      # Design tokens, custom colors, animations
├── next.config.mjs
├── tsconfig.json
└── package.json
```

---

## 🎬 Intro Scene — Animation Sequence

1. **Scene 1** — 3D Biryani plate appears center-screen with falling rice grains and steam
2. **Scene 2** — Camera pans down; coffee pours from under the plate into a branded FOOD BREW cup
3. **Scene 3** — "FOOD-BREW" text rises from coffee steam with gold glow
4. **Scene 4** — The hyphen splits into two halves that fall away with rotation and gravity
5. **Scene 5** — "FOOD BREW" settles, background brightens, seamless transition into Hero

**Plays once per session** via `sessionStorage`. Skip button appears after 2 seconds.  
**Reduced-motion** fallback: simple 1.5s fade for accessibility.

---

## 🎡 3D Orbit Systems

| Feature | Dish Orbit | Coffee Orbit |
|---|---|---|
| Direction | Anti-clockwise ↺ | Clockwise ↻ |
| Count | 6 dishes | 6 coffee items |
| Radius | 1.8 units | 1.6 units |
| Items | Biryani, Burger, Pizza, Pasta, Grill, Dessert | Espresso, Cappuccino, Mocha, Latte, Caramel Macchiato, Hazelnut Brew |
| Hover | Scale + tooltip + point light | Scale + tooltip + point light |
| Depth | Scale-based 3D feel | Same |

---

## 🧊 Swapping in Real 3D Models

All 3D objects are built from Three.js primitives. To replace with real GLB assets:

```tsx
// In DishOrbit.tsx, replace the geometry with:
import { useGLTF } from '@react-three/drei';

function BiryaniDish() {
  const { scene } = useGLTF('/models/biryani.glb');
  return <primitive object={scene} />;
}
```

**Placeholder model paths** (ready for swapping):
- `/public/models/biryani.glb`
- `/public/models/burger.glb`
- `/public/models/pasta.glb`
- `/public/models/pizza.glb`
- `/public/models/grill.glb`
- `/public/models/dessert.glb`
- `/public/models/coffee-cup.glb`
- `/public/models/cappuccino.glb`
- `/public/models/latte.glb`

Preload models for performance: add `useGLTF.preload('/models/biryani.glb')` at the bottom of each orbit file.

---

## 🌐 Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect your GitHub repo to Vercel dashboard for auto-deploy
```

**Environment Variables** (optional, for future integrations):
```env
NEXT_PUBLIC_SITE_URL=https://foodbrew.com
# Add Stripe, email service keys here as needed
```

**Vercel config** — The project works out of the box with Vercel. No additional `vercel.json` required.

---

## 🎨 Design System

### Color Tokens
| Token | Value | Usage |
|---|---|---|
| `brew-espresso` | `#1F120B` | Page background |
| `brew-coffee` | `#3B2416` | Card backgrounds |
| `brew-cinnamon` | `#8C4F24` | Borders, accents |
| `brew-caramel` | `#C98A3D` | Primary gold |
| `brew-saffron` | `#D98C2B` | CTA gradient |
| `brew-cream` | `#F6E7D8` | Primary text |
| `brew-white` | `#FFF8F1` | Light backgrounds |

### Typography
- **Display/Headings**: Playfair Display (`font-display`)
- **Subtext/Italic**: Cormorant Garamond (`font-body`)
- **UI/Labels**: Inter (`font-ui`)

---

## ♿ Accessibility

- Skip intro button (visible after 2s)
- `aria-label` on all interactive elements
- Semantic HTML throughout (`nav`, `main`, `section`, `article`, `footer`)
- Keyboard navigation for carousel, menu filters, mobile nav
- `prefers-reduced-motion` respected — disables Lenis, simplifies intro, reduces particle count
- Min 44×44px touch targets on all buttons
- Colour contrast meets WCAG AA

---

## 📱 Performance

- Heavy 3D sections (`IntroScene`, `ThreeCarousel`) loaded with `dynamic` + `ssr: false`
- `Suspense` fallbacks on all R3F canvases
- Particle counts reduced 60% on mobile (`isMobileDevice()`)
- Image optimisation via Next.js `<Image>` component
- Font display `swap` to prevent FOUT
- `hardware-accelerated` transforms for animations

---

## 🔮 Roadmap / Extension Points

- [ ] Replace primitive 3D with real GLB assets from artists
- [ ] Add Stripe for online ordering payments
- [ ] Add a CMS (Sanity / Contentful) for menu management
- [ ] Real-time reservation system (Calendly API or custom)
- [ ] Email notifications (Resend / SendGrid)
- [ ] Analytics (Vercel Analytics / Posthog)
- [ ] Multi-language (i18n) support
- [ ] Loyalty programme integration

---

## 📄 License

Built for FOOD BREW. All rights reserved.

---

*Made with obsessive attention to detail.*  
*"THIS IS NOT NORMAL AI OUTPUT."*
