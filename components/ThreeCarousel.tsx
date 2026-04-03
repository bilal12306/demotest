'use client';

import { useRef, useState, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CAROUSEL_ITEMS = [
  {
    id: 'biryani',
    name: 'Royal Saffron Biryani',
    desc: 'The crown jewel of our kitchen',
    price: '$24',
    colorA: '#D4A96A',
    colorB: '#E8A830',
    shape: 'sphere',
  },
  {
    id: 'espresso',
    name: 'Gold Reserve Espresso',
    desc: 'Single-origin Ethiopian perfection',
    price: '$8',
    colorA: '#1F0F06',
    colorB: '#8C4F24',
    shape: 'cylinder',
  },
  {
    id: 'burger',
    name: 'Wagyu Smash Burger',
    desc: 'Double patty, truffle aioli, brioche',
    price: '$28',
    colorA: '#8B3A1A',
    colorB: '#C8702A',
    shape: 'box',
  },
  {
    id: 'pasta',
    name: 'Truffle Pappardelle',
    desc: 'Wild mushroom ragù, black truffle',
    price: '$26',
    colorA: '#E8C870',
    colorB: '#C87844',
    shape: 'torus',
  },
  {
    id: 'tart',
    name: 'Valrhona Chocolate Tart',
    desc: 'Dark ganache, sea salt caramel',
    price: '$14',
    colorA: '#3D1508',
    colorB: '#C84A4A',
    shape: 'sphere',
  },
];

// ─── CAROUSEL ITEM 3D ────────────────────────────────────────────────────────
function CarouselItem3D({
  item,
  position,
  isCenter,
  onClick,
}: {
  item: (typeof CAROUSEL_ITEMS)[0];
  position: [number, number, number];
  isCenter: boolean;
  onClick: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current || !meshRef.current) return;

    // Float animation
    groupRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * (isCenter ? 1.2 : 0.8)) * 0.08;

    // Scale toward target
    const targetScale = isCenter ? (hovered ? 1.15 : 1.0) : 0.65;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

    // Lerp to position
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, position[0], 0.1);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, position[2], 0.1);

    // Rotation
    meshRef.current.rotation.y += isCenter ? 0.008 : 0.004;
  });

  const renderShape = () => {
    const mat = (
      <meshStandardMaterial
        color={isCenter ? item.colorA : item.colorA}
        roughness={isCenter ? 0.3 : 0.5}
        metalness={0.2}
        emissive={isCenter ? item.colorB : '#000000'}
        emissiveIntensity={isCenter ? 0.1 : 0}
      />
    );

    switch (item.shape) {
      case 'cylinder':
        return (
          <mesh>
            <cylinderGeometry args={[0.5, 0.4, 0.8, 32]} />
            {mat}
          </mesh>
        );
      case 'box':
        return (
          <mesh>
            <boxGeometry args={[0.9, 0.9, 0.9]} />
            {mat}
          </mesh>
        );
      case 'torus':
        return (
          <mesh>
            <torusGeometry args={[0.4, 0.18, 16, 48]} />
            {mat}
          </mesh>
        );
      default:
        return (
          <mesh>
            <sphereGeometry args={[0.5, 32, 32]} />
            {mat}
          </mesh>
        );
    }
  };

  return (
    <group
      ref={groupRef}
      position={[position[0], position[1], position[2]]}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <mesh ref={meshRef}>
        {renderShape()}
      </mesh>

      {/* Center item label */}
      {isCenter && (
        <Html center position={[0, -1.2, 0]} style={{ pointerEvents: 'none' }}>
          <div
            style={{
              textAlign: 'center',
              color: '#F6E7D8',
              fontFamily: 'Inter, sans-serif',
              opacity: 0.9,
            }}
          >
            <div
              style={{
                fontSize: '10px',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: '#C98A3D',
                marginBottom: '4px',
              }}
            >
              {item.price}
            </div>
            <div
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '16px',
                fontWeight: '700',
              }}
            >
              {item.name}
            </div>
            <div
              style={{
                fontSize: '11px',
                color: 'rgba(246, 231, 216, 0.5)',
                marginTop: '2px',
              }}
            >
              {item.desc}
            </div>
          </div>
        </Html>
      )}

      {/* Glow for center */}
      {isCenter && (
        <pointLight
          position={[0, 0, 0.5]}
          intensity={hovered ? 2 : 1}
          color={item.colorB}
          distance={3}
        />
      )}

      {/* Ground shadow — use circleGeometry scaled to ellipse */}
      <mesh
        position={[0, -0.85, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[isCenter ? 1.0 : 0.65, isCenter ? 0.5 : 0.32, 1]}
      >
        <circleGeometry args={[0.6, 32]} />
        <meshBasicMaterial
          color="#000000"
          transparent
          opacity={isCenter ? 0.3 : 0.15}
        />
      </mesh>
    </group>
  );
}

// ─── SCENE ───────────────────────────────────────────────────────────────────
function CarouselScene({
  currentIndex,
  onSelect,
}: {
  currentIndex: number;
  onSelect: (i: number) => void;
}) {
  const total = CAROUSEL_ITEMS.length;

  const getPosition = (i: number): [number, number, number] => {
    const diff = i - currentIndex;
    const normalised = ((diff % total) + total) % total;
    const adjusted = normalised > total / 2 ? normalised - total : normalised;

    const x = adjusted * 2.4;
    const z = -Math.abs(adjusted) * 0.8;
    return [x, 0, z];
  };

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 3]} intensity={2} color="#FFF8F1" />
      <pointLight position={[-5, 2, -2]} intensity={0.8} color="#D98C2B" />
      <pointLight position={[5, 2, -2]} intensity={0.8} color="#C98A3D" />

      {CAROUSEL_ITEMS.map((item, i) => {
        const diff = Math.abs(i - currentIndex);
        const normalised = Math.min(diff, total - diff);
        if (normalised > 2) return null; // Only render visible items

        return (
          <CarouselItem3D
            key={item.id}
            item={item}
            position={getPosition(i)}
            isCenter={i === currentIndex}
            onClick={() => onSelect(i)}
          />
        );
      })}
    </>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function ThreeCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const total = CAROUSEL_ITEMS.length;

  const prev = () => setCurrentIndex((i) => (i - 1 + total) % total);
  const next = () => setCurrentIndex((i) => (i + 1) % total);

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - dragStartX.current;
    if (Math.abs(dx) > 40) {
      dx > 0 ? prev() : next();
    }
  };

  return (
    <section
      id="carousel"
      className="relative section-gap overflow-hidden"
      aria-label="Featured items carousel"
    >
      {/* Section label */}
      <div className="container-brew mb-12 relative z-10">
        <div className="text-center">
          <span className="font-ui text-xs tracking-[0.3em] text-brew-caramel uppercase block mb-4">
            Explore
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-brew-cream">
            Featured{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #C98A3D, #D98C2B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Creations
            </span>
          </h2>
        </div>
      </div>

      {/* 3D Canvas */}
      <div
        className="relative h-[500px] md:h-[600px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-live="polite"
        aria-label={`Showing ${CAROUSEL_ITEMS[currentIndex].name}`}
      >
        {/* Ambient background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(201,138,61,0.06) 0%, transparent 70%)',
          }}
        />

        <Canvas
          camera={{ position: [0, 1.5, 6], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          style={{ width: '100%', height: '100%' }}
        >
          <Suspense fallback={null}>
            <CarouselScene
              currentIndex={currentIndex}
              onSelect={setCurrentIndex}
            />
          </Suspense>
        </Canvas>

        {/* Navigation buttons */}
        <button
          onClick={prev}
          className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 hover:scale-110"
          style={{
            background: 'rgba(31, 18, 11, 0.8)',
            border: '1px solid rgba(201, 138, 61, 0.2)',
            backdropFilter: 'blur(10px)',
            color: '#C98A3D',
          }}
          aria-label="Previous item"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={next}
          className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 hover:scale-110"
          style={{
            background: 'rgba(31, 18, 11, 0.8)',
            border: '1px solid rgba(201, 138, 61, 0.2)',
            backdropFilter: 'blur(10px)',
            color: '#C98A3D',
          }}
          aria-label="Next item"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
          {CAROUSEL_ITEMS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === currentIndex ? '24px' : '6px',
                height: '6px',
                background:
                  i === currentIndex
                    ? 'linear-gradient(90deg, #C98A3D, #D98C2B)'
                    : 'rgba(201, 138, 61, 0.25)',
              }}
              aria-label={`Go to ${CAROUSEL_ITEMS[i].name}`}
            />
          ))}
        </div>
      </div>

      {/* Info panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="container-brew mt-8 flex flex-col items-center text-center"
        >
          <span className="font-ui text-xs tracking-[0.3em] text-brew-caramel uppercase mb-2">
            {CAROUSEL_ITEMS[currentIndex].price}
          </span>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-brew-cream mb-2">
            {CAROUSEL_ITEMS[currentIndex].name}
          </h3>
          <p className="font-ui text-sm text-brew-cream/45 mb-8">
            {CAROUSEL_ITEMS[currentIndex].desc}
          </p>

          <div className="flex items-center gap-4">
            <a href="/order" className="btn-primary">
              Order Now
            </a>
            <a href="/menu" className="btn-outline">
              View Details
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
