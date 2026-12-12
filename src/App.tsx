import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

// UI
import CustomCursor from '@/components/ui/CustomCursor';
import Preloader from '@/components/ui/Preloader';
import BackgroundAtmosphere from '@/components/ui/BackgroundAtmosphere';

// Layout
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

// Sections
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import FloatingSkills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [loading, setLoading] = useState(() => !prefersReducedMotion);
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (loading || prefersReducedMotion) return;

      gsap.to('.hero-desc', { y: 0, opacity: 1, duration: 0.9, delay: 0.15, ease: 'power3.out' });
      gsap.to('.hero-card-1', {
        y: 0,
        opacity: 1,
        rotate: 0,
        duration: 1.1,
        delay: 0.3,
        ease: 'power4.out',
      });
      gsap.to('.hero-card-2', {
        y: 0,
        opacity: 1,
        duration: 1.1,
        delay: 0.5,
        ease: 'power4.out',
      });

      gsap.from('.about-title', {
        scrollTrigger: { trigger: '#about', start: 'top 75%' },
        y: 45,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      });
      gsap.from('.about-text', {
        scrollTrigger: { trigger: '#about', start: 'top 68%' },
        y: 28,
        opacity: 0,
        duration: 0.9,
        delay: 0.15,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.exp-card').forEach((card) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: 'top 85%' },
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
      });
    },
    { scope: container, dependencies: [loading, prefersReducedMotion] },
  );

  return (
    <main ref={container} id="main-content" className="relative min-h-screen bg-bg">
      <CustomCursor />
      <BackgroundAtmosphere />

      {loading && !prefersReducedMotion && <Preloader onComplete={() => setLoading(false)} />}

      <div style={{ visibility: loading ? 'hidden' : 'visible' }}>
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Experience />
        <FloatingSkills />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
