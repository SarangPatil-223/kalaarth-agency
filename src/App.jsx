import { Suspense, lazy, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import PaperGrainOverlay from './components/PaperGrainOverlay';
import Preloader from './components/Preloader';
import FilmScrollProgress from './components/FilmScrollProgress';
import Navbar from './components/Navbar';
import MarqueeStrip from './components/MarqueeStrip';
import HeroSection from './sections/HeroSection';
import ServicesSection from './sections/ServicesSection';
import StickyConversionTools from './components/StickyConversionTools';

const MockupShowcaseSection = lazy(() => import('./sections/MockupShowcaseSection'));
const PortfolioSection = lazy(() => import('./sections/PortfolioSection'));
const BeforeAfterSection = lazy(() => import('./sections/BeforeAfterSection'));
const ProcessSection = lazy(() => import('./sections/ProcessSection'));
const ResultsSection = lazy(() => import('./sections/ResultsSection'));
const PackagesSection = lazy(() => import('./sections/PackagesSection'));
const TestimonialsSection = lazy(() => import('./sections/TestimonialsSection'));
const FaqSection = lazy(() => import('./sections/FaqSection'));
const InquirySection = lazy(() => import('./sections/InquirySection'));
const FooterSection = lazy(() => import('./sections/FooterSection'));

gsap.registerPlugin(ScrollTrigger);

function SectionFallback() {
  return <div className="min-h-[240px] bg-[#D9CFBB]" aria-hidden="true" />;
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedService, setSelectedService] = useState('Reels');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#D9CFBB] text-[#2A2A2A] relative">
      <PaperGrainOverlay />
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <FilmScrollProgress />
      <Navbar />

      <main>
        {/* A) Hero */}
        <HeroSection ready={preloaderDone} />

        {/* Marquee Ticker */}
        <MarqueeStrip dark />

        {/* B) What We Do (Services) */}
        <ServicesSection onSelectService={setSelectedService} />

        <Suspense fallback={<SectionFallback />}>
          {/* C) Mockup Showcase */}
          <MockupShowcaseSection />

          {/* D) Portfolio / Our Work */}
          <PortfolioSection />

          <MarqueeStrip dark={false} />

          {/* E) Before / After */}
          <BeforeAfterSection />

          {/* F) Process */}
          <ProcessSection />

          {/* G) Results / Why Brands Choose Kalaarth */}
          <ResultsSection />

          {/* H) Packages */}
          <PackagesSection />

          {/* I) Client Logos + Testimonials */}
          <TestimonialsSection />

          {/* J) FAQ */}
          <FaqSection />

          {/* K) Lead Generation Inquiry */}
          <InquirySection preselectedService={selectedService} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        {/* L) Footer */}
        <FooterSection />
      </Suspense>

      <StickyConversionTools />
    </div>
  );
}
