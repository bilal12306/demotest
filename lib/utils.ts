import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// ─── CLASSNAME UTILITY ───────────────────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── DEVICE DETECTION ────────────────────────────────────────────────────────
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isLowPerfDevice(): boolean {
  if (typeof window === 'undefined') return false;
  // Use hardwareConcurrency as a rough proxy for low-end devices
  return (navigator.hardwareConcurrency ?? 4) <= 2;
}

// ─── FORMAT HELPERS ──────────────────────────────────────────────────────────
export function formatPrice(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(value);
}

// ─── MATH ────────────────────────────────────────────────────────────────────
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin;
}

// ─── INTRO HELPERS ───────────────────────────────────────────────────────────
export function hasPlayedIntro(): boolean {
  if (typeof sessionStorage === 'undefined') return false;
  return sessionStorage.getItem('foodbrew-intro-played') === 'true';
}

export function markIntroPlayed(): void {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem('foodbrew-intro-played', 'true');
  }
}

// ─── SCROLL HELPERS ──────────────────────────────────────────────────────────
export function scrollToSection(id: string, offset = 80): void {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}
