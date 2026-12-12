import { useEffect } from 'react';
import BackgroundAtmosphere from '@/components/ui/BackgroundAtmosphere';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import About from '@/components/sections/About';
import FloatingSkills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';
import { useLanguage } from '@/contexts/LanguageContext';

export default function App() {
  const { lang } = useLanguage();

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  return (
    <div className="bg-paper text-ink">
      <BackgroundAtmosphere />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects />
        <About />
        <FloatingSkills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
