'use client';

import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

const COFFEES = [
  { id: 'espresso', label: 'Espresso', color: '#1F0F06', accent: '#8C4F24' },
  { id: 'cappuccino', label: 'Cappuccino', color: '#C8A060', accent: '#E8D0A0' },
  { id: 'mocha', label: 'Dark Mocha', color: '#2A1008', accent: '#8B3A1A' },
  { id: 'latte', label: 'Silk Latte', color: '#C0946A', accent: '#E8C490' },
  { id: 'caramel', label: 'Caramel Macchiato', color: '#D48C2B', accent: '#F0C040' },
  { id: 'hazelnut', label: 'Hazelnut Brew', color: '#8C6030', accent: '#C89850' },
];

// ─── ESPRESSO CUP ────────────────────────────────────────────────────────────
function EspressoCup({ color, accent }: { color: string; accent: string }) {
  return (
    <group scale={0.85}>
      {/* Cup */}
      <mesh>
        <cylinderGeometry args={[0.2, 0.15, 0.32, 32]} />
        <meshStandardMaterial color="#3B2416" roughness={0.15} metalness={0.1} />
      </mesh>
      {/* Coffee */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.18, 0.14, 0.1, 32]} />
        <meshStandardMaterial color={color} roughness={0.05} metalness={0.3} />
      </mesh>
      {/* Foam top */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.19, 0.18, 0.02, 32]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
      {/* Handle */}
      <mesh position={[0.24, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.09, 0.018, 6, 20, Math.PI]} />
        <meshStandardMaterial color="#3B2416" roughness={0.15} />
      </mesh>
      {/* Saucer */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.32, 0.28, 0.04, 32]} />
        <meshStandardMaterial color="#F0EAE0" roughness={0.1} />
      </mesh>
    </group>
  );
}

// ─── CAPPUCCINO CUP (larger with foam) ───────────────────────────────────────
function CappuccinoCup({ color, accent }: { color: string; accent: string }) {
  return (
    <group scale={0.9}>
      {/* Cup body */}
      <mesh>
        <cylinderGeometry args={[0.25, 0.18, 0.4, 32]} />
        <meshStandardMaterial color="#F0EAE0" roughness={0.1} />
      </mesh>
      {/* Coffee */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.23, 0.17, 0.2, 32]} />
        <meshStandardMaterial color={color} roughness={0.1} />
      </mesh>
      {/* Foam layers */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.04, 32]} />
        <meshStandardMaterial color="#F8F0E0" roughness={0.4} />
      </mesh>
      {/* Latte art */}
      <mesh position={[0, 0.23, 0]}>
        <torusGeometry args={[0.1, 0.02, 6, 24]} />
        <meshStandardMaterial color={accent} roughness={0.3} />
      </mesh>
      {/* Handle */}
      <mesh position={[0.29, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.12, 0.02, 6, 24, Math.PI]} />
        <meshStandardMaterial color="#E0DAD0" roughness={0.1} />
      </mesh>
    </group>
  );
}

// ─── COFFEE BEAN ─────────────────────────────────────────────────────────────
function CoffeeBean({ color }: { color: string }) {
  const beanRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!beanRef.current) return;
    beanRef.current.rotation.x = state.clock.elapsedTime * 0.5;
    beanRef.current.rotation.z = state.clock.elapsedTime * 0.3;
  });

  return (
    <group ref={beanRef} scale={0.8}>
      {/* Bean body */}
      <mesh>
        <sphereGeometry args={[0.25, 24, 12]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Bean crease */}
      <mesh>
        <cylinderGeometry args={[0.04, 0.04, 0.52, 8]} />
        <meshStandardMaterial color="#1A0A04" roughness={0.8} />
      </mesh>
    </group>
  );
}

// ─── SWIRL ICON ──────────────────────────────────────────────────────────────
function CoffeeSwirl({ color, accent }: { color: string; accent: string }) {
  const swirlRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!swirlRef.current) return;
    swirlRef.current.rotation.y = state.clock.elapsedTime * 1.5;
  });

  return (
    <group ref={swirlRef} scale={0.85}>
      {/* Background disk */}
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 0.04, 32]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.3} />
      </mesh>
      {/* Swirl ring 1 */}
      <mesh position={[0, 0.03, 0]}>
        <torusGeometry args={[0.18, 0.025, 8, 32, Math.PI * 1.5]} />
        <meshStandardMaterial color={accent} roughness={0.3} metalness={0.5} />
      </mesh>
      {/* Swirl ring 2 */}
      <mesh position={[0, 0.06, 0]} rotation={[0, Math.PI * 0.6, 0]}>
        <torusGeometry args={[0.1, 0.02, 8, 24, Math.PI]} />
        <meshStandardMaterial color={accent} roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}

// ─── COFFEE ITEM ─────────────────────────────────────────────────────────────
function CoffeeItem({
  index,
  total,
  radius,
  label,
  coffeeId,
  color,
  accent,
}: {
  index: number;
  total: number;
  radius: number;
  label: string;
  coffeeId: string;
  color: string;
  accent: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const baseAngle = (index / total) * Math.PI * 2;
  const speed = 0.15; // clockwise (positive)

  useFrame((state) => {
    if (!groupRef.current) return;
    const angle = baseAngle + state.clock.elapsedTime * speed;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    const depth = (Math.sin(angle) + 1) / 2;
    const scale = hovered ? 1.2 : 0.75 + depth * 0.5;

    groupRef.current.position.x = x;
    groupRef.current.position.z = z;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1 + index * 0.5) * 0.08;
    groupRef.current.scale.setScalar(scale);
  });

  const renderCoffee = () => {
    switch (coffeeId) {
      case 'espresso': return <EspressoCup color={color} accent={accent} />;
      case 'cappuccino': return <CappuccinoCup color={color} accent={accent} />;
      case 'mocha': return <CoffeeBean color={color} />;
      case 'latte': return <CappuccinoCup color={color} accent={accent} />;
      case 'caramel': return <CoffeeSwirl color={color} accent={accent} />;
      case 'hazelnut': return <CoffeeBean color={color} />;
      default: return <EspressoCup color={color} accent={accent} />;
    }
  };

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {renderCoffee()}

      {hovered && (
        <Html center position={[0, 0.65, 0]} style={{ pointerEvents: 'none' }}>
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

      {hovered && (
        <pointLight position={[0, 0.3, 0]} intensity={1} color="#C98A3D" distance={1.2} />
      )}
    </group>
  );
}

// ─── SCENE ───────────────────────────────────────────────────────────────────
function CoffeeOrbitScene() {
  const RADIUS = 1.6;

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 3, 2]} intensity={1.5} color="#D98C2B" />
      <pointLight position={[-2, 2, -2]} intensity={0.8} color="#FFF8F1" />

      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[RADIUS, 0.005, 8, 100]} />
        <meshStandardMaterial
          color="#C98A3D"
          roughness={0.3}
          metalness={0.6}
          transparent
          opacity={0.15}
        />
      </mesh>

      {COFFEES.map((coffee, i) => (
        <CoffeeItem
          key={coffee.id}
          index={i}
          total={COFFEES.length}
          radius={RADIUS}
          label={coffee.label}
          coffeeId={coffee.id}
          color={coffee.color}
          accent={coffee.accent}
        />
      ))}
    </>
  );
}

// ─── EXPORT ──────────────────────────────────────────────────────────────────
export default function CoffeeOrbit() {
  return (
    <Canvas
      camera={{ position: [0, 2, 4], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <CoffeeOrbitScene />
      </Suspense>
    </Canvas>
  );
}
