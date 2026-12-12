import { ArrowDownRight, EnvelopeSimple } from '@phosphor-icons/react';
import StudentLanyard from '@/components/ui/StudentLanyard';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero = () => {
  const { lang } = useLanguage();

  return (
    <section id="hero" className="hero-split" aria-label="Introduction">
      <div className="container hero-split__grid">
        {/* Left Column: Monumental Typography, Primary Actions, and Verified Metrics */}
        <div className="hero-copy" data-reveal style={{ '--i': 0 } as React.CSSProperties}>
          <div>
            <h1>
              {lang === 'vi'
                ? 'KỸ SƯ PHẦN MỀM FULLSTACK ĐÀ NẴNG'
                : 'FULLSTACK SOFTWARE ENGINEER IN DA NANG'}
            </h1>

            <div style={{ marginTop: 'var(--space-lg)' }}>
              {lang === 'vi' ? (
                <p className="lead">
                  Trương Minh Trung Huy phát triển{' '}
                  <mark>ứng dụng web, API và hệ thống AI</mark> vận hành thực tế.
                </p>
              ) : (
                <p className="lead">
                  Trương Minh Trung Huy builds{' '}
                  <mark>production web apps, APIs, and AI systems</mark> end to end.
                </p>
              )}

              <div className="hero-actions">
                <a href="#contact" className="btn btn--ink">
                  <EnvelopeSimple size={20} weight="bold" aria-hidden="true" />
                  <span>{lang === 'vi' ? 'Trao đổi công việc' : 'Talk to me'}</span>
                </a>
                <a href="#projects" className="btn">
                  <span>{lang === 'vi' ? 'Xem 14 dự án' : 'Explore 14 projects'}</span>
                  <ArrowDownRight size={20} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* 3-Column Architectural Figures Strip */}
          <div className="hero-figures" aria-label={lang === 'vi' ? 'Số liệu GitHub' : 'GitHub figures'}>
            <div className="hero-figure-item">
              <strong className="hero-figure-num">26</strong>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                {lang === 'vi' ? 'Kho mã nguồn công khai' : 'Public repositories'}
              </span>
            </div>
            <div className="hero-figure-item">
              <strong className="hero-figure-num">750+</strong>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                {lang === 'vi' ? 'Đóng góp năm qua' : 'Commits past year'}
              </span>
            </div>
            <div className="hero-figure-item">
              <strong className="hero-figure-num">1.400+</strong>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                {lang === 'vi' ? 'Bài kiểm thử tự động' : 'Automated tests'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Physics Hanging Student ID Lanyard */}
        <div data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <StudentLanyard />
        </div>
      </div>
    </section>
  );
};

export default Hero;
