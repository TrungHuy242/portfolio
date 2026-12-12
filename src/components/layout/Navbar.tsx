import { useEffect, useState } from 'react';
import { Menu, X, Globe, FileText } from 'lucide-react';
import { NAV_LINKS } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <nav
      className="fixed top-0 left-0 w-full h-16 sm:h-20 px-4 sm:px-6 md:px-12 flex items-center justify-between z-40 backdrop-blur-xl border-b border-white/10 bg-black/55"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Brand */}
      <a
        href="#"
        onClick={() => setActiveSection('')}
        className="font-display text-xl sm:text-2xl font-bold tracking-tighter hover-target flex items-center gap-2"
      >
        <span>
          T<span className="text-accent">.</span>HUY
        </span>
        <span className="hidden lg:inline-block text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/50">
          Fullstack
        </span>
      </a>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-5 lg:gap-9 text-xs font-medium uppercase tracking-widest text-white/60">
        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 transition-colors duration-300 ${
                isActive ? 'text-white font-semibold' : 'hover:text-white'
              }`}
            >
              {t(link.label)}
              {isActive && (
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent rounded-full" />
              )}
            </a>
          );
        })}

        {/* Language Toggle */}
        <button
          type="button"
          onClick={toggleLang}
          className="px-3 py-1.5 rounded-full border border-white/15 bg-white/5 hover:border-accent/60 hover:text-white transition-all flex items-center gap-1.5 text-[11px] font-mono tracking-wider cursor-pointer"
          aria-label={lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
        >
          <Globe size={13} className="text-accent" />
          <span className={lang === 'vi' ? 'text-white font-bold' : 'text-white/40'}>VI</span>
          <span className="text-white/25">/</span>
          <span className={lang === 'en' ? 'text-white font-bold' : 'text-white/40'}>EN</span>
        </button>

        {/* Resume CTA */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 lg:px-5 py-2 border border-white/25 rounded-full hover:bg-white hover:text-black transition-all duration-300 font-bold group flex items-center gap-2 text-white"
        >
          <FileText size={13} className="text-accent group-hover:text-black transition-colors" />
          <span>{lang === 'vi' ? 'XEM CV' : 'RESUMÉ'}</span>
        </a>
      </div>

      {/* Mobile controls */}
      <div className="flex md:hidden items-center gap-2">
        <button
          type="button"
          onClick={toggleLang}
          className="px-2.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-[11px] font-mono text-white flex items-center gap-1"
          aria-label={lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
        >
          <Globe size={12} className="text-accent" />
          <span>{lang.toUpperCase()}</span>
        </button>

        <button
          type="button"
          className="p-2 hover-target min-w-[44px] min-h-[44px] flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-black/95 backdrop-blur-2xl z-50 flex flex-col items-center justify-center gap-6 pb-[env(safe-area-inset-bottom)]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-2xl font-display font-bold uppercase tracking-wider transition-colors ${
                activeSection === link.href ? 'text-accent' : 'text-white/80 hover:text-accent'
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {t(link.label)}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 px-7 py-3 border border-accent/60 rounded-full text-accent text-sm font-bold uppercase tracking-widest hover:bg-accent hover:text-black transition-all flex items-center gap-2"
            onClick={() => setMobileOpen(false)}
          >
            <FileText size={15} />
            <span>{lang === 'vi' ? 'MỞ CV (PDF) ↗' : 'OPEN RESUMÉ ↗'}</span>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
