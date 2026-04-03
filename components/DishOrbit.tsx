'use client';

import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

const DISHES = [
  {
    id: 'biryani',
    label: 'Royal Biryani',
    colors: { plate: '#E8E0D0', rice: '#D4A96A', accent: '#E8A830' },
  },
  {
    id: 'burger',
    label: 'Gourmet Burger',
    colors: { plate: '#F0EAD6', bun: '#C8702A', patty: '#8B3A1A' },
  },
  {
    id: 'pizza',
    label: 'Artisan Pizza',
    colors: { plate: '#F2ECD8', crust: '#D4944A', sauce: '#A93F2D' },
  },
  {
    id: 'pasta',
    label: 'Truffle Pasta',
    colors: { plate: '#EDE7D5', pasta: '#E8C870', sauce: '#C87844' },
  },
  {
    id: 'grill',
    label: 'Smoky Platter',
    colors: { plate: '#EEE8DA', meat: '#8B2C18', char: '#2A1A0E' },
  },
  {
    id: 'dessert',
    label: 'Velvet Dessert',
    colors: { plate: '#F4EEE6', base: '#D4806A', top: '#C8444A' },
  },
];

// ─── BIRYANI DISH ────────────────────────────────────────────────────────────
function BiryaniDish({ hovered }: { hovered: boolean }) {
  return (
    <group>
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[0.42, 0.36, 0.06, 48]} />
        <meshStandardMaterial color="#F0EAE0" roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.3, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color="#D4A96A" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.18, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.4]} />
        <meshStandardMaterial color="#E8A830" roughness={0.9} />
      </mesh>
    </group>
  );
}

// ─── BURGER DISH ─────────────────────────────────────────────────────────────
function BurgerDish({ hovered }: { hovered: boolean }) {
  return (
    <group>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.4, 0.35, 0.04, 32]} />
        <meshStandardMaterial color="#F0EAD6" roughness={0.1} />
      </mesh>
      {/* Bottom bun */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.1, 32]} />
        <meshStandardMaterial color="#C8702A" roughness={0.7} />
      </mesh>
      {/* Patty */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.27, 0.27, 0.06, 32]} />
        <meshStandardMaterial color="#5C1F0A" roughness={0.9} />
      </mesh>
      {/* Lettuce */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.32, 0.30, 0.03, 16]} />
        <meshStandardMaterial color="#7AB840" roughness={0.8} />
      </mesh>
      {/* Top bun */}
      <mesh position={[0, 0.24, 0]}>
        <sphereGeometry args={[0.28, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#D4804A" roughness={0.6} />
      </mesh>
      {/* Sesame seeds */}
      {[...Array(5)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 5) * Math.PI * 2) * 0.15,
            0.38,
            Math.sin((i / 5) * Math.PI * 2) * 0.15,
          ]}
        >
          <sphereGeometry args={[0.018, 6, 6]} />
          <meshStandardMaterial color="#E8E0C0" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

// ─── PIZZA DISH ──────────────────────────────────────────────────────────────
function PizzaDish({ hovered }: { hovered: boolean }) {
  return (
    <group>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.45, 0.38, 0.04, 32]} />
        <meshStandardMaterial color="#F2ECD8" roughness={0.1} />
      </mesh>
      {/* Pizza base */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.04, 32]} />
        <meshStandardMaterial color="#D4944A" roughness={0.7} />
      </mesh>
      {/* Sauce */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.02, 32]} />
        <meshStandardMaterial color="#A93F2D" roughness={0.8} />
      </mesh>
      {/* Cheese */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.02, 32]} />
        <meshStandardMaterial color="#E8C040" roughness={0.6} />
      </mesh>
      {/* Toppings */}
      {[...Array(6)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 6) * Math.PI * 2) * 0.18,
            0.07,
            Math.sin((i / 6) * Math.PI * 2) * 0.18,
          ]}
        >
          <cylinderGeometry args={[0.05, 0.05, 0.03, 8]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#A93F2D' : '#4A8A1A'} roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

// ─── PASTA DISH ──────────────────────────────────────────────────────────────
function PastaDish({ hovered }: { hovered: boolean }) {
  return (
    <group>
      {/* Bowl */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.38, 32, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} />
        <meshStandardMaterial color="#F0EAE0" roughness={0.1} side={THREE.BackSide} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.36, 32, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} />
        <meshStandardMaterial color="#E0DAD0" roughness={0.2} />
      </mesh>
      {/* Pasta mound */}
      <mesh position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.25, 24, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color="#E8C870" roughness={0.85} />
      </mesh>
      {/* Sauce */}
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.16, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
        <meshStandardMaterial color="#C87844" roughness={0.7} />
      </mesh>
      {/* Basil */}
      <mesh position={[0.1, 0.18, 0.05]} rotation={[0.3, 0, 0.2]}>
        <boxGeometry args={[0.08, 0.002, 0.06]} />
        <meshStandardMaterial color="#4A8A1A" roughness={0.8} />
      </mesh>
    </group>
  );
}

// ─── GENERIC DISH FALLBACK ───────────────────────────────────────────────────
function GenericDish({
  colorA,
  colorB,
}: {
  colorA: string;
  colorB: string;
}) {
  return (
    <group>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.4, 0.34, 0.06, 32]} />
        <meshStandardMaterial color="#EEE8DA" roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <sphereGeometry args={[0.28, 24, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color={colorA} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <sphereGeometry args={[0.15, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color={colorB} roughness={0.6} />
      </mesh>
    </group>
  );
}

// ─── DISH ITEM ───────────────────────────────────────────────────────────────
function DishItem({
  index,
  total,
  radius,
  label,
  dishId,
}: {
  index: number;
  total: number;
  radius: number;
  label: string;
  dishId: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const baseAngle = (index / total) * Math.PI * 2;
  const speed = 0.18; // anti-clockwise

  useFrame((state) => {
    if (!groupRef.current) return;
    const angle = baseAngle - state.clock.elapsedTime * speed;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    // Depth-based scale for 3D feel
    const depth = (Math.sin(angle) + 1) / 2;
    const scale = hovered
      ? 1.2
      : 0.75 + depth * 0.5;

    groupRef.current.position.x = x;
    groupRef.current.position.z = z;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2 + index) * 0.08;
    groupRef.current.scale.setScalar(scale);
    groupRef.current.rotation.y = angle + Math.PI / 2;
  });

  const renderDish = () => {
    switch (dishId) {
      case 'biryani': return <BiryaniDish hovered={hovered} />;
      case 'burger': return <BurgerDish hovered={hovered} />;
      case 'pizza': return <PizzaDish hovered={hovered} />;
      case 'pasta': return <PastaDish hovered={hovered} />;
      case 'grill': return <GenericDish colorA="#8B3A1A" colorB="#4A2010" />;
      case 'dessert': return <GenericDish colorA="#D4806A" colorB="#C84A4A" />;
      default: return <GenericDish colorA="#D4A96A" colorB="#8B3A1A" />;
    }
  };

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {renderDish()}

      {/* Tooltip */}
      {hovered && (
        <Html
          center
          position={[0, 0.7, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: 'rgba(31, 18, 11, 0.9)',
              border: '1px solid rgba(201, 138, 61, 0.3)',
              borderRadius: '8px',
              padding: '6px 14px',
              whiteSpace: 'nowrap',
              backdropFilter: 'blur(10px)',
              color: '#F6E7D8',
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            {label}
          </div>
        </Html>
      )}

      {/* Hover glow */}
      {hovered && (
        <pointLight
          position={[0, 0.3, 0]}
          intensity={1.5}
          color="#D98C2B"
          distance={1.5}
        />
      )}
    </group>
  );
}

// ─── ORBIT RING ──────────────────────────────────────────────────────────────
function OrbitRing({ radius }: { radius: number }) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.x = Math.PI / 2.4;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.05;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, 0.006, 8, 120]} />
      <meshStandardMaterial
        color="#C98A3D"
        roughness={0.3}
        metalness={0.6}
        transparent
        opacity={0.2}
      />
    </mesh>
  );
}

// ─── SCENE ───────────────────────────────────────────────────────────────────
function DishOrbitScene() {
  const RADIUS = 1.8;

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 4, 3]} intensity={2} color="#FFF8F1" />
      <pointLight position={[-3, 2, -2]} intensity={1} color="#D98C2B" />
      <pointLight position={[0, -3, 1]} intensity={0.5} color="#8C4F24" />

      <OrbitRing radius={RADIUS} />

      {DISHES.map((dish, i) => (
        <DishItem
          key={dish.id}
          index={i}
          total={DISHES.length}
          radius={RADIUS}
          label={dish.label}
          dishId={dish.id}
        />
      ))}
    </>
  );
}

// ─── EXPORT ──────────────────────────────────────────────────────────────────
export default function DishOrbit() {
  return (
    <Canvas
      camera={{ position: [0, 2.5, 4.5], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <DishOrbitScene />
      </Suspense>
    </Canvas>
  );
}
