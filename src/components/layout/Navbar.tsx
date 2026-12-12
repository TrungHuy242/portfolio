import { useEffect, useState } from 'react';
import { List, X, FilePdf, Translate } from '@phosphor-icons/react';
import { NAV_LINKS } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const ids = ['projects', 'archive', 'skills', 'contact'];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(`#${id}`);
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0 },
      );
      io.observe(el);
      observers.push(io);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="slab-nav">
      <nav
        className="slab-nav__inner"
        aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}
      >
        <a
          href="#hero"
          onClick={() => setActiveSection('')}
          className="slab-wordmark"
          aria-label="Trương Minh Trung Huy"
        >
          TRUNG HUY
        </a>

        <div className="slab-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`slab-link ${activeSection === link.href ? 'slab-link--active' : ''}`}
            >
              {t(link.label)}
            </a>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="slab-link"
          >
            <FilePdf size={16} weight="bold" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Hồ sơ PDF' : 'Resume PDF'}</span>
          </a>

          <button
            type="button"
            onClick={toggleLang}
            className="slab-link"
            aria-label={lang === 'vi' ? 'Switch language to English' : 'Chuyển sang Tiếng Việt'}
          >
            <Translate size={16} weight="bold" aria-hidden="true" />
            <span>{lang === 'vi' ? 'English' : 'Tiếng Việt'}</span>
          </button>

          <a href="#contact" className="slab-link">
            {lang === 'vi' ? 'Trao đổi ngay' : 'Talk to me'}
          </a>
        </div>

        <button
          type="button"
          className="slab-menu-btn"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
        >
          {mobileOpen ? (
            <X size={20} weight="bold" aria-hidden="true" />
          ) : (
            <List size={20} weight="bold" aria-hidden="true" />
          )}
          <span>{mobileOpen ? (lang === 'vi' ? 'Đóng' : 'Close') : 'Menu'}</span>
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-nav-panel" className="slab-mobile-panel">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="btn"
              onClick={() => setMobileOpen(false)}
            >
              {t(link.label)}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            onClick={() => setMobileOpen(false)}
          >
            <FilePdf size={20} weight="bold" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Mở hồ sơ PDF' : 'Open Resume PDF'}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              toggleLang();
              setMobileOpen(false);
            }}
            className="btn"
          >
            <Translate size={20} weight="bold" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Chuyển sang English' : 'Switch to Tiếng Việt'}</span>
          </button>
          <a
            href="#contact"
            className="btn btn--ink"
            onClick={() => setMobileOpen(false)}
          >
            {lang === 'vi' ? 'Trao đổi công việc' : 'Talk to me'}
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
