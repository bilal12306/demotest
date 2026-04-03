'use client';

import { useEffect, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';

// ─── 3D BIRYANI PLATE ───────────────────────────────────────────────────────
function BiryaniPlate({ visible }: { visible: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const grains = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    if (!groupRef.current || !visible) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
  });

  // Generate rice grains
  const grainPositions = Array.from({ length: 60 }, (_, i) => ({
    x: (Math.random() - 0.5) * 1.2,
    y: Math.random() * 0.3,
    z: (Math.random() - 0.5) * 1.2,
    scale: 0.02 + Math.random() * 0.03,
  }));

  if (!visible) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Plate base */}
      <mesh position={[0, -0.15, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.4, 1.2, 0.12, 64]} />
        <meshStandardMaterial
          color="#F8F0E8"
          roughness={0.1}
          metalness={0.05}
        />
      </mesh>

      {/* Plate rim */}
      <mesh position={[0, -0.08, 0]}>
        <torusGeometry args={[1.3, 0.08, 16, 64]} />
        <meshStandardMaterial color="#E8E0D8" roughness={0.15} />
      </mesh>

      {/* Biryani rice mound */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <sphereGeometry args={[0.9, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial
          color="#D4A96A"
          roughness={0.8}
          metalness={0}
        />
      </mesh>

      {/* Saffron layer */}
      <mesh position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.6, 32, 8, 0, Math.PI * 2, 0, Math.PI * 0.4]} />
        <meshStandardMaterial color="#E8A830" roughness={0.9} />
      </mesh>

      {/* Rice grains */}
      {grainPositions.map((grain, i) => (
        <mesh
          key={i}
          position={[grain.x * 0.9, 0.42 + grain.y, grain.z * 0.9]}
          rotation={[Math.random() * Math.PI, 0, Math.random() * Math.PI]}
        >
          <capsuleGeometry args={[grain.scale, grain.scale * 2, 4, 8]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? '#E8D5A0' : i % 3 === 1 ? '#D4C080' : '#C8A050'}
            roughness={0.7}
          />
        </mesh>
      ))}

      {/* Spice dots */}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh
          key={`spice-${i}`}
          position={[
            Math.cos((i / 8) * Math.PI * 2) * 0.5,
            0.48,
            Math.sin((i / 8) * Math.PI * 2) * 0.5,
          ]}
        >
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#8B1A1A" roughness={0.8} />
        </mesh>
      ))}

      {/* Steam particles */}
      {Array.from({ length: 6 }, (_, i) => (
        <SteamParticle key={i} index={i} />
      ))}
    </group>
  );
}

function SteamParticle({ index }: { index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const offset = index * 0.5;

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = (state.clock.elapsedTime + offset) % 2;
    meshRef.current.position.y = 0.6 + t * 0.8;
    meshRef.current.scale.setScalar(1 - t * 0.5);
    if (meshRef.current.material instanceof THREE.MeshStandardMaterial) {
      meshRef.current.material.opacity = Math.max(0, 0.4 - t * 0.3);
    }
    meshRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5 + offset) * 0.1;
  });

  return (
    <mesh
      ref={meshRef}
      position={[
        (Math.random() - 0.5) * 0.6,
        0.6,
        (Math.random() - 0.5) * 0.6,
      ]}
    >
      <sphereGeometry args={[0.06, 8, 8]} />
      <meshStandardMaterial
        color="#E0D8D0"
        transparent
        opacity={0.4}
        roughness={1}
      />
    </mesh>
  );
}

// ─── COFFEE CUP 3D ──────────────────────────────────────────────────────────
function CoffeeCup({ visible, fillProgress }: { visible: boolean; fillProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const coffeeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
    // Fill the coffee based on progress
    if (coffeeRef.current) {
      coffeeRef.current.scale.y = fillProgress;
      coffeeRef.current.position.y = -0.25 + fillProgress * 0.15;
    }
  });

  if (!visible) return null;

  return (
    <group ref={groupRef} position={[0, -1.8, 0]}>
      {/* Cup body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.55, 0.42, 0.8, 64]} />
        <meshStandardMaterial
          color="#3B2416"
          roughness={0.15}
          metalness={0.1}
        />
      </mesh>

      {/* Cup inner */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.50, 0.40, 0.7, 64]} />
        <meshStandardMaterial color="#2A1A0E" roughness={0.3} />
      </mesh>

      {/* Coffee liquid */}
      <mesh ref={coffeeRef} position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.48, 0.38, 0.3, 64]} />
        <meshStandardMaterial
          color="#5C3317"
          roughness={0.05}
          metalness={0.2}
        />
      </mesh>

      {/* Coffee surface foam */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.49, 0.49, 0.04, 64]} />
        <meshStandardMaterial
          color="#C8A040"
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Latte art swirl */}
      <mesh position={[0, 0.28, 0]}>
        <torusGeometry args={[0.25, 0.04, 8, 32]} />
        <meshStandardMaterial color="#F0C060" roughness={0.5} />
      </mesh>

      {/* Handle */}
      <mesh position={[0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.2, 0.04, 8, 32, Math.PI]} />
        <meshStandardMaterial color="#3B2416" roughness={0.15} />
      </mesh>

      {/* Saucer */}
      <mesh position={[0, -0.48, 0]}>
        <cylinderGeometry args={[0.85, 0.75, 0.08, 64]} />
        <meshStandardMaterial color="#F8F0E8" roughness={0.1} />
      </mesh>
    </group>
  );
}

// ─── COFFEE POUR STREAM ──────────────────────────────────────────────────────
function CoffeePourStream({ visible }: { visible: boolean }) {
  const streamRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!streamRef.current || !visible) return;
    streamRef.current.rotation.y = state.clock.elapsedTime * 2;
    const scale = 0.85 + Math.sin(state.clock.elapsedTime * 8) * 0.05;
    streamRef.current.scale.x = scale;
    streamRef.current.scale.z = scale;
  });

  if (!visible) return null;

  return (
    <group position={[0, -0.5, 0]}>
      <mesh ref={streamRef}>
        <cylinderGeometry args={[0.06, 0.03, 1.2, 16]} />
        <meshStandardMaterial
          color="#3D1F08"
          roughness={0.05}
          metalness={0.3}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Droplets */}
      {Array.from({ length: 5 }, (_, i) => (
        <PourDroplet key={i} index={i} />
      ))}
    </group>
  );
}

function PourDroplet({ index }: { index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const offset = index * 0.3;

  useFrame((state) => {
    if (!ref.current) return;
    const t = ((state.clock.elapsedTime * 1.5 + offset) % 1);
    ref.current.position.y = -t * 0.4;
    ref.current.scale.setScalar(1 - t * 0.5);
  });

  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshStandardMaterial color="#3D1F08" roughness={0.1} />
    </mesh>
  );
}

// ─── FLOATING LOGO TEXT ──────────────────────────────────────────────────────
function FloatingLogoText({ progress }: { progress: number }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = -1.2 + progress * 1.5;
    ref.current.scale.setScalar(0.5 + progress * 0.5);
    if (ref.current.children[0]) {
      (ref.current.children[0] as THREE.Mesh).material &&
        ((ref.current.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial)
          ?.color.setHex(0xC98A3D);
    }
  });

  return (
    <group ref={ref} position={[0, -1.2, 0]}>
      {/* Logo placeholder boxes to simulate text */}
      <mesh position={[-0.6, 0, 0]}>
        <boxGeometry args={[0.9, 0.2, 0.05]} />
        <meshStandardMaterial color="#C98A3D" roughness={0.2} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.08, 0.25, 0.05]} />
        <meshStandardMaterial color="#D98C2B" roughness={0.1} metalness={0.6} emissive="#C98A3D" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.6, 0, 0]}>
        <boxGeometry args={[0.9, 0.2, 0.05]} />
        <meshStandardMaterial color="#C98A3D" roughness={0.2} metalness={0.5} />
      </mesh>
    </group>
  );
}

// ─── AMBIENT PARTICLES ───────────────────────────────────────────────────────
function AmbientParticles() {
  const points = useRef<THREE.Points>(null);

  const particlePositions = new Float32Array(
    Array.from({ length: 200 * 3 }, () => (Math.random() - 0.5) * 8)
  );

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.03;
    points.current.rotation.x = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlePositions.length / 3}
          array={particlePositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#D98C2B"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// ─── SCENE STAGE ─────────────────────────────────────────────────────────────
function IntroStage({
  phase,
  fillProgress,
  logoProgress,
}: {
  phase: number;
  fillProgress: number;
  logoProgress: number;
}) {
  const { camera } = useThree();

  useFrame(() => {
    // Phase 2: camera moves down
    if (phase >= 2) {
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, -1.5, 0.04);
    }
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[2, 3, 2]} intensity={2} color="#D98C2B" />
      <pointLight position={[-2, 2, -2]} intensity={1} color="#C98A3D" />
      <pointLight position={[0, -2, 1]} intensity={0.8} color="#8C4F24" />
      <spotLight
        position={[0, 5, 0]}
        angle={0.4}
        penumbra={0.5}
        intensity={3}
        color="#FFF8F1"
        castShadow
      />

      {/* Particles */}
      <AmbientParticles />

      {/* Phase 1: Biryani */}
      <BiryaniPlate visible={phase >= 1} />

      {/* Phase 2+: Coffee pour */}
      <CoffeePourStream visible={phase >= 2} />

      {/* Phase 2+: Coffee cup */}
      <CoffeeCup visible={phase >= 2} fillProgress={fillProgress} />

      {/* Phase 3+: Logo text */}
      {logoProgress > 0 && <FloatingLogoText progress={logoProgress} />}
    </>
  );
}

// ─── MAIN INTRO COMPONENT ────────────────────────────────────────────────────
export default function IntroScene() {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState(0);
  const [fillProgress, setFillProgress] = useState(0);
  const [logoProgress, setLogoProgress] = useState(0);
  const [hyphenSplit, setHyphenSplit] = useState(false);
  const [logoText, setLogoText] = useState<'FOOD-BREW' | 'FOOD BREW'>('FOOD-BREW');
  const [showSkip, setShowSkip] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const hyphenLeftRef = useRef<HTMLSpanElement>(null);
  const hyphenRightRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Check if intro was already played this session
    const played = sessionStorage.getItem('foodbrew-intro-played');
    if (played) {
      setIsVisible(false);
      return;
    }

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Simplified transition for reduced motion
      setTimeout(() => {
        sessionStorage.setItem('foodbrew-intro-played', 'true');
        setIsVisible(false);
      }, 1500);
      return;
    }

    // Show skip button after 2s
    const skipTimer = setTimeout(() => setShowSkip(true), 2000);

    // GSAP timeline
    const tl = gsap.timeline();

    // Phase 1: Biryani appears
    tl.to({}, { duration: 0.5 }).call(() => setPhase(1));

    // Rice settles (1.5s)
    tl.to({}, { duration: 1.5 });

    // Phase 2: Camera moves, coffee pours
    tl.call(() => setPhase(2));

    // Fill coffee cup
    tl.to(
      {},
      {
        duration: 2,
        onUpdate: function () {
          setFillProgress(this.progress());
        },
      }
    );

    // Phase 3: Logo rises
    tl.call(() => setPhase(3));
    tl.to(
      {},
      {
        duration: 1.5,
        onUpdate: function () {
          setLogoProgress(this.progress());
        },
      }
    );

    // Phase 4: Hyphen split animation
    // tl.call sets state; we wait 2 rAF ticks for React to commit the DOM
    // before firing gsap.to — avoids the null-ref race condition.
    tl.call(() => {
      setHyphenSplit(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (hyphenLeftRef.current) {
            gsap.to(hyphenLeftRef.current, {
              x: -30, y: 80, rotation: -45, opacity: 0,
              duration: 0.8, ease: 'power2.in',
            });
          }
          if (hyphenRightRef.current) {
            gsap.to(hyphenRightRef.current, {
              x: 30, y: 80, rotation: 45, opacity: 0,
              duration: 0.8, ease: 'power2.in',
            });
          }
        });
      });
    });

    // Wait for hyphen animation (0.8s) + buffer, then remove hyphen from logo
    tl.to({}, { duration: 1.1 }).call(() => {
      setLogoText('FOOD BREW');
    });

    // Phase 5: Transition out
    tl.to(overlayRef.current, {
      opacity: 0,
      duration: 1.2,
      ease: 'power2.inOut',
      delay: 0.5,
    }).call(() => {
      sessionStorage.setItem('foodbrew-intro-played', 'true');
      setIsVisible(false);
    });

    return () => {
      clearTimeout(skipTimer);
      tl.kill();
    };
  }, []);

  const handleSkip = () => {
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: () => {
        sessionStorage.setItem('foodbrew-intro-played', 'true');
        setIsVisible(false);
      },
    });
  };

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      className="intro-overlay"
      style={{
        background: 'radial-gradient(ellipse at center, #2A1A0E 0%, #1F120B 60%, #0D0806 100%)',
      }}
    >
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 1.5, 5], fov: 45 }}
          shadows
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <IntroStage
              phase={phase}
              fillProgress={fillProgress}
              logoProgress={logoProgress}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* CSS 2D Logo overlay for hyphen animation */}
      {phase >= 3 && logoProgress > 0.5 && (
        <div
          ref={logoRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ zIndex: 10 }}
        >
          <div
            className="relative"
            style={{
              opacity: logoProgress,
              transform: `translateY(${(1 - logoProgress) * 40}px)`,
            }}
          >
            {hyphenSplit ? (
              <div className="relative">
                <span
                  className="font-display text-6xl md:text-8xl font-black tracking-widest"
                  style={{
                    color: '#C98A3D',
                    textShadow: '0 0 40px rgba(201, 138, 61, 0.6)',
                  }}
                >
                  FOOD
                </span>
                <span
                  ref={hyphenLeftRef}
                  className="font-display text-6xl md:text-8xl font-black"
                  style={{
                    color: '#D98C2B',
                    display: 'inline-block',
                    position: 'relative',
                  }}
                >
                  -
                </span>
                <span
                  ref={hyphenRightRef}
                  className="font-display text-6xl md:text-8xl font-black tracking-widest"
                  style={{
                    color: '#C98A3D',
                    textShadow: '0 0 40px rgba(201, 138, 61, 0.6)',
                    display: 'inline-block',
                  }}
                >
                  BREW
                </span>
              </div>
            ) : (
              <div className="font-display text-6xl md:text-8xl font-black tracking-widest text-center">
                <span
                  style={{
                    background: 'linear-gradient(135deg, #C98A3D, #D98C2B, #F0B848)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    textShadow: 'none',
                    filter: 'drop-shadow(0 0 20px rgba(201, 138, 61, 0.4))',
                  }}
                >
                  {logoText}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(201,138,61,0.08) 0%, transparent 70%)',
          zIndex: 1,
        }}
      />

      {/* Skip button */}
      {showSkip && (
        <button
          onClick={handleSkip}
          className="absolute bottom-8 right-8 z-20 font-ui text-sm tracking-widest uppercase text-brew-cream/50 hover:text-brew-caramel transition-colors duration-300 flex items-center gap-2"
          aria-label="Skip intro animation"
        >
          Skip intro
          <span className="inline-block w-4 h-px bg-current" />
        </button>
      )}

      {/* Loading indicator for early phase */}
      {phase === 0 && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="w-8 h-8 border border-brew-caramel/30 border-t-brew-caramel rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
