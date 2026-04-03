'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Star, Plus, Eye } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

type Category = 'all' | 'mains' | 'coffee' | 'desserts' | 'combos';

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'mains', label: 'Main Dishes' },
  { id: 'coffee', label: 'Coffee Brews' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'combos', label: 'Signature Combos' },
];

const MENU_ITEMS = [
  {
    id: 1,
    category: 'mains',
    name: 'Royal Saffron Biryani',
    desc: 'Slow-cooked basmati, aged saffron, whole spices, raita',
    price: '24.00',
    rating: 4.9,
    reviews: 342,
    tags: ['Bestseller', 'Halal'],
    popular: true,
    bgColor: '#D4A96A',
  },
  {
    id: 2,
    category: 'mains',
    name: 'Wagyu Smash Burger',
    desc: 'Double wagyu, truffle aioli, caramelised shallots, brioche',
    price: '28.00',
    rating: 4.8,
    reviews: 218,
    tags: ['New', 'Premium'],
    popular: false,
    bgColor: '#8B3A1A',
  },
  {
    id: 3,
    category: 'mains',
    name: 'Truffle Pappardelle',
    desc: 'Fresh pasta, wild mushroom ragù, black truffle, parmesan',
    price: '26.00',
    rating: 4.9,
    reviews: 196,
    tags: ['Vegetarian', 'Seasonal'],
    popular: true,
    bgColor: '#E8C870',
  },
  {
    id: 4,
    category: 'coffee',
    name: 'Gold Reserve Espresso',
    desc: 'Ethiopian single-origin, hand-pulled, gold crema',
    price: '8.00',
    rating: 5.0,
    reviews: 524,
    tags: ['Bestseller'],
    popular: true,
    bgColor: '#1F0F06',
  },
  {
    id: 5,
    category: 'coffee',
    name: 'Cardamom Cold Brew',
    desc: '20-hr cold extraction, green cardamom, honey, ice',
    price: '10.00',
    rating: 4.8,
    reviews: 301,
    tags: ['Signature'],
    popular: false,
    bgColor: '#3B2416',
  },
  {
    id: 6,
    category: 'coffee',
    name: 'Hazelnut Silk Latte',
    desc: 'Oat milk, roasted hazelnut, double shot, cinnamon',
    price: '9.50',
    rating: 4.7,
    reviews: 267,
    tags: ['Vegan'],
    popular: false,
    bgColor: '#8C6030',
  },
  {
    id: 7,
    category: 'desserts',
    name: 'Valrhona Chocolate Tart',
    desc: 'Dark chocolate ganache, sea salt caramel, edible gold',
    price: '14.00',
    rating: 4.9,
    reviews: 189,
    tags: ['Indulgent'],
    popular: true,
    bgColor: '#3D1508',
  },
  {
    id: 8,
    category: 'desserts',
    name: 'Pistachio Rose Panna Cotta',
    desc: 'Persian rose water, pistachio praline, berry coulis',
    price: '12.00',
    rating: 4.8,
    reviews: 145,
    tags: ['Gluten Free'],
    popular: false,
    bgColor: '#8FAF6A',
  },
  {
    id: 9,
    category: 'combos',
    name: 'The FOOD BREW Experience',
    desc: 'Biryani + Cardamom Brew + Chocolate Tart — the complete journey',
    price: '45.00',
    rating: 5.0,
    reviews: 412,
    tags: ['Must Try', 'For Two'],
    popular: true,
    bgColor: '#C98A3D',
  },
  {
    id: 10,
    category: 'combos',
    name: 'The Smoky Duo',
    desc: 'Wagyu Burger + Dark Roast Espresso — bold meets bolder',
    price: '36.00',
    rating: 4.9,
    reviews: 287,
    tags: ['Bestseller'],
    popular: false,
    bgColor: '#5C1F0A',
  },
];

function MenuCard({
  item,
  index,
}: {
  item: (typeof MENU_ITEMS)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-2xl flex flex-col"
      style={{
        background: 'linear-gradient(160deg, rgba(59,36,22,0.6), rgba(31,18,11,0.8))',
        border: '1px solid rgba(201, 138, 61, 0.1)',
      }}
      whileHover={{ y: -6 }}
    >
      {/* Image placeholder with color block */}
      <div
        className="relative h-44 overflow-hidden"
        style={{ background: `${item.bgColor}20` }}
      >
        {/* Color gradient preview */}
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
          style={{
            background: `radial-gradient(ellipse at center, ${item.bgColor}60 0%, ${item.bgColor}20 60%, transparent 100%)`,
          }}
        />

        {/* Popular badge */}
        {item.popular && (
          <div
            className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
            }}
          >
            <Star size={8} className="fill-brew-espresso text-brew-espresso" />
            <span className="font-ui text-[9px] tracking-[0.2em] uppercase text-brew-espresso font-bold">
              Popular
            </span>
          </div>
        )}

        {/* Tags */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          {item.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="font-ui text-[9px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-full"
              style={{
                background: 'rgba(31, 18, 11, 0.85)',
                border: '1px solid rgba(201, 138, 61, 0.2)',
                color: '#C98A3D',
                backdropFilter: 'blur(8px)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Rating */}
        <div className="flex items-center gap-2 mb-2.5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                className={
                  i < Math.floor(item.rating)
                    ? 'fill-brew-caramel text-brew-caramel'
                    : 'text-brew-cream/20'
                }
              />
            ))}
          </div>
          <span className="font-ui text-xs text-brew-caramel font-semibold">
            {item.rating}
          </span>
          <span className="font-ui text-xs text-brew-cream/30">
            ({item.reviews})
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-brew-cream mb-1.5">
          {item.name}
        </h3>
        <p className="font-ui text-xs text-brew-cream/45 leading-relaxed flex-1 mb-4">
          {item.desc}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-3.5" style={{ borderTop: '1px solid rgba(201,138,61,0.1)' }}>
          <div>
            <span className="font-ui text-xs text-brew-cream/30 uppercase tracking-widest">
              from
            </span>
            <div
              className="font-display text-xl font-bold"
              style={{
                background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              ${item.price}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="w-8 h-8 rounded-full border border-brew-caramel/20 flex items-center justify-center text-brew-cream/50 hover:text-brew-caramel hover:border-brew-caramel/40 transition-all duration-300"
              aria-label={`View details for ${item.name}`}
            >
              <Eye size={13} />
            </button>

            <motion.button
              onClick={handleAdd}
              className="flex items-center gap-2 px-4 py-2 rounded-full font-ui text-xs font-semibold tracking-wider uppercase transition-all duration-300"
              style={{
                background: added
                  ? 'rgba(143, 175, 106, 0.2)'
                  : 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                color: added ? '#8FAF6A' : '#1F120B',
                border: added ? '1px solid rgba(143, 175, 106, 0.3)' : 'none',
              }}
              whileTap={{ scale: 0.95 }}
              aria-label={added ? 'Added to order' : `Add ${item.name} to order`}
            >
              {added ? (
                '✓ Added'
              ) : (
                <>
                  <Plus size={12} />
                  Add
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedMenu() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filtered =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <section
      id="featured-menu"
      className="relative section-gap"
      aria-labelledby="menu-heading"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(59,36,22,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="container-brew relative z-10">
        <SectionHeading
          eyebrow="Our Menu"
          title={
            <>
              A taste of{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                everything exceptional
              </span>
            </>
          }
          subtitle="From first sip to last bite, every item on our menu is crafted to exceed expectations."
          centered
        />

        {/* Filter tabs */}
        <div className="flex items-center justify-center gap-2 mt-12 mb-10 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="relative px-5 py-2.5 rounded-full font-ui text-sm tracking-wide transition-all duration-300"
              style={{
                color: activeCategory === cat.id ? '#1F120B' : 'rgba(246, 231, 216, 0.5)',
                background:
                  activeCategory === cat.id
                    ? 'linear-gradient(135deg, #C98A3D, #D98C2B)'
                    : 'transparent',
                border:
                  activeCategory === cat.id
                    ? 'none'
                    : '1px solid rgba(201, 138, 61, 0.15)',
              }}
            >
              {cat.label}
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="category-bg"
                  className="absolute inset-0 rounded-full -z-10"
                  style={{ background: 'linear-gradient(135deg, #C98A3D, #D98C2B)' }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View full menu CTA */}
        <div className="text-center mt-14">
          <a href="/menu" className="btn-outline inline-flex items-center gap-2">
            Browse Full Menu
            <span className="text-xs text-brew-caramel/50">({MENU_ITEMS.length}+ items)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
