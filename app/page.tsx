"use client";

import dynamic from 'next/dynamic';
import HeroSection from '@/components/HeroSection';
import SignatureFusion from '@/components/SignatureFusion';
import WhyFoodBrew from '@/components/WhyFoodBrew';
import FeaturedMenu from '@/components/FeaturedMenu';
import AboutSection from '@/components/AboutSection';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

// Heavy 3D components loaded dynamically
const IntroScene = dynamic(() => import('@/components/IntroScene'), {
  ssr: false,
});

const ThreeCarousel = dynamic(() => import('@/components/ThreeCarousel'), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-brew-caramel border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});


export default function HomePage() {
  return (
    <>
      {/* Cinematic Intro Scene — plays once per session */}
      <IntroScene />

      {/* Hero with 3D orbit systems */}
      <HeroSection />

      {/* Signature Dish + Coffee Pairing Cards */}
      <SignatureFusion />

      {/* Why Food Brew Feature Cards */}
      <WhyFoodBrew />

      {/* Featured Menu Showcase */}
      <FeaturedMenu />

      {/* Interactive 3D Carousel */}
      <ThreeCarousel />

      {/* Brand Story */}
      <AboutSection />

      {/* Customer Testimonials */}
      <Testimonials />

      {/* Conversion CTA */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </>
  );
}
