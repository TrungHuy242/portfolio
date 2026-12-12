import { ArrowDownRight, EnvelopeSimple } from '@phosphor-icons/react';
import { PERSONAL_INFO, PROJECTS } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero = () => {
  const { lang, t } = useLanguage();
  const leadProject = PROJECTS[0];

  return (
    <section id="hero" className="hero-ledge" aria-label="Introduction">
      <div className="container hero-ledge__frame">
        {/* Top Ledge Field: Real captured product screen + architectural index cells */}
        <div className="cells hero-stage-cells" data-reveal style={{ '--i': 0 } as React.CSSProperties}>
          <figure
            className="cell cell--flush hero-screen-slot"
            data-slot="hero"
            data-kind="product"
            data-alt="Live LimoGreen electric shuttle web platform"
          >
            {leadProject.screenshot && (
              <img
                src={leadProject.screenshot.src}
                width={leadProject.screenshot.width}
                height={leadProject.screenshot.height}
                alt={t(leadProject.screenshot.alt)}
                fetchPriority="high"
              />
            )}
          </figure>

          <div className="cell cell--flush hero-side-stack">
            <div className="hero-side-top">
              <span
                className="display-head num"
                style={{ fontSize: 'var(--text-display-s)' }}
              >
                26
              </span>
              <p style={{ fontSize: 'var(--text-sm)' }}>
                {lang === 'vi'
                  ? 'Kho mã nguồn mở trên GitHub, hơn 750 đóng góp.'
                  : 'Public GitHub repositories, over 750 commits.'}
              </p>
            </div>

            <div className="hero-side-bottom">
              <figure
                className="hero-portrait-slot"
                data-slot="portrait"
                data-alt="Portrait of Truong Minh Trung Huy"
              >
                <img
                  src="/images/portrait.jpg"
                  width={600}
                  height={868}
                  alt={PERSONAL_INFO.name}
                />
              </figure>

              <div
                style={{
                  padding: 'var(--space-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 'var(--space-xs)',
                }}
              >
                <p style={{ fontWeight: 700, fontSize: 'var(--text-md)' }}>
                  {PERSONAL_INFO.name}
                </p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  {t(PERSONAL_INFO.school)}, {t(PERSONAL_INFO.city)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Ledge Headline, 1 Sentence, and Primary Actions */}
        <div className="hero-ledge__foot" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <h1>
            {lang === 'vi'
              ? 'KỸ SƯ PHẦN MỀM FULLSTACK ĐÀ NẴNG'
              : 'FULLSTACK SOFTWARE ENGINEER IN DA NANG'}
          </h1>

          <div>
            {lang === 'vi' ? (
              <p className="lead">
                Xây dựng <mark>ứng dụng web, kiến trúc API và hệ thống AI</mark> vận hành thực tế.
              </p>
            ) : (
              <p className="lead">
                Building <mark>production web apps, backend APIs, and AI systems</mark> end to end.
              </p>
            )}

            <div className="hero-actions">
              <a href="#contact" className="btn btn--ink">
                <EnvelopeSimple size={20} weight="bold" aria-hidden="true" />
                <span>{lang === 'vi' ? 'Trao đổi công việc' : 'Talk to me'}</span>
              </a>
              <a href="#projects" className="btn">
                <span>{lang === 'vi' ? 'Xem 14 dự án' : 'See 14 projects'}</span>
                <ArrowDownRight size={20} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
