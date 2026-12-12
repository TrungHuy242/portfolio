import { ArrowUpRight } from '@phosphor-icons/react';
import { PERSONAL_INFO } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Brutal Statement Band (one blunt verifiable engineering statement set huge across the container).
 */
const About = () => {
  const { lang } = useLanguage();

  return (
    <section id="about" className="sec-s band-ink" aria-label="Engineering statement">
      <div className="container" data-reveal>
        <h2 style={{ maxWidth: '22ch', fontSize: 'var(--text-display-s)' }}>
          {lang === 'vi'
            ? '750 ĐÓNG GÓP MÃ NGUỒN VÀ HƠN 1.400 BÀI KIỂM THỬ TỰ ĐỘNG TRONG NĂM QUA.'
            : '750 COMMITS AND OVER 1,400 AUTOMATED TESTS SHIPPED IN THE PAST YEAR.'}
        </h2>

        <div
          style={{
            marginTop: 'var(--space-xl)',
            paddingTop: 'var(--space-lg)',
            borderTop: 'var(--rule-hair) solid var(--color-muted)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 'var(--space-md)',
          }}
        >
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--color-paper-2)' }}>
            {lang === 'vi'
              ? 'Kiểm thử Pytest, Vitest và Playwright E2E trên các hệ thống chạy thực tế bằng Docker.'
              : 'Verified with Pytest, Vitest, and Playwright E2E across containerized Docker deployments.'}
          </p>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-xs)',
              fontWeight: 700,
              color: 'var(--color-accent)',
              textDecoration: 'underline',
              whiteSpace: 'nowrap',
            }}
          >
            <span>github.com/TrungHuy242</span>
            <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
