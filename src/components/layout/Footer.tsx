import { PERSONAL_INFO } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Hallmark Letter Close footer (draw 4a43f0: sign-off, place, date, and real links).
 */
const Footer = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="letter-footer">
      <div className="container letter-footer__grid">
        <div style={{ display: 'grid', gap: 'var(--space-xs)' }}>
          <p style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>
            {lang === 'vi'
              ? 'Cảm ơn bạn đã xem qua hồ sơ và mã nguồn.'
              : 'Thank you for reading through the work.'}
          </p>
          <p style={{ fontSize: 'var(--text-md)' }}>
            {PERSONAL_INFO.name}, {t(PERSONAL_INFO.city)} ({lang === 'vi' ? 'Cập nhật 12/2026' : 'Updated December 2026'})
          </p>
        </div>

        <nav
          aria-label={lang === 'vi' ? 'Liên kết chân trang' : 'Footer links'}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-lg)',
            justifyContent: 'flex-start',
          }}
        >
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            GitHub
          </a>
          <a
            href={`https://zalo.me/${PERSONAL_INFO.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Zalo
          </a>
          <a
            href={PERSONAL_INFO.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Facebook
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {lang === 'vi' ? 'Hồ sơ PDF' : 'Resume PDF'}
          </a>
          <a
            href="/cv.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {lang === 'vi' ? 'Bản in CV' : 'Print CV'}
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
