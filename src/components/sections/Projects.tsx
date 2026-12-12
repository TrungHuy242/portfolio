import { useState, type KeyboardEvent } from 'react';
import {
  ArrowUpRight,
  GithubLogo,
  CheckFat,
  ArrowLeft,
  ArrowRight,
  GlobeSimple,
} from '@phosphor-icons/react';
import { PROJECTS, ARCHIVE_PROJECTS, ARCHIVE_FILTERS, PERSONAL_INFO } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ArchiveCategory } from '@/types';

const Projects = () => {
  const { lang, t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [archiveFilter, setArchiveFilter] = useState<ArchiveCategory>('all');

  const current = PROJECTS[selectedIndex];
  const visibleArchive =
    archiveFilter === 'all'
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((item) => item.category === archiveFilter);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (index + 1) % PROJECTS.length;
      setSelectedIndex(next);
      document.getElementById(`proj-tab-${next}`)?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (index - 1 + PROJECTS.length) % PROJECTS.length;
      setSelectedIndex(prev);
      document.getElementById(`proj-tab-${prev}`)?.focus();
    }
  };

  return (
    <>
      {/* Section 2: Six Flagship Case Studies Workbench */}
      <section id="projects" className="sec-m band-paper-2" aria-labelledby="projects-heading">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="projects-heading">
              {lang === 'vi' ? 'SÁU HỆ THỐNG CHỦ LỰC' : 'SIX SELECTED SYSTEMS'}
            </h2>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-md)',
              }}
            >
              <p className="lead">
                {lang === 'vi'
                  ? 'Đồ án tốt nghiệp AI, sản phẩm thương mại và các nền tảng Fullstack.'
                  : 'Graduation AI thesis, live commercial web, and fullstack platforms.'}
              </p>

              <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
                <button
                  type="button"
                  className="btn"
                  style={{ minHeight: '44px', paddingInline: 'var(--space-sm)' }}
                  onClick={() =>
                    setSelectedIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
                  }
                  aria-label={lang === 'vi' ? 'Dự án trước' : 'Previous project'}
                >
                  <ArrowLeft size={20} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{ minHeight: '44px', paddingInline: 'var(--space-sm)' }}
                  onClick={() => setSelectedIndex((i) => (i + 1) % PROJECTS.length)}
                  aria-label={lang === 'vi' ? 'Dự án tiếp theo' : 'Next project'}
                >
                  <ArrowRight size={20} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div
            className="case-tabs"
            role="tablist"
            aria-label={lang === 'vi' ? 'Danh sách sáu dự án tiêu biểu' : 'Six selected projects'}
            data-reveal
          >
            {PROJECTS.map((proj, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={proj.id}
                  id={`proj-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`proj-panel-${idx}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className="case-tab"
                >
                  <span className="num" style={{ fontWeight: 900, fontSize: 'var(--text-lg)' }}>
                    {proj.id}
                  </span>
                  <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{proj.title}</span>
                </button>
              );
            })}
          </div>

          <div
            key={current.id}
            id={`proj-panel-${selectedIndex}`}
            role="tabpanel"
            aria-labelledby={`proj-tab-${selectedIndex}`}
            className="case-panel panel-animate"
          >
            <div className="case-panel__body">
              <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: 'var(--space-xs)',
                    paddingBottom: 'var(--space-sm)',
                    borderBottom: 'var(--rule-hair) solid var(--color-rule)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-muted)',
                  }}
                >
                  <span style={{ fontWeight: 700, color: 'var(--color-ink)' }}>
                    {t(current.role)}
                  </span>
                  <span className="num">{current.period}</span>
                </div>

                <h3>{current.title}</h3>
                <p>{t(current.description)}</p>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'grid',
                    gap: 'var(--space-xs)',
                  }}
                >
                  {current.highlights[lang].map((point) => (
                    <li
                      key={point}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 'var(--space-xs)',
                        fontSize: 'var(--text-sm)',
                      }}
                    >
                      <CheckFat
                        size={16}
                        weight="bold"
                        aria-hidden="true"
                        style={{ flexShrink: 0, marginTop: 'var(--space-2xs)' }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                  {current.tech.map((item) => (
                    <span key={item} className="tech-chip">
                      {item}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 'var(--space-md)',
                  }}
                >
                  {current.liveUrl && (
                    <a
                      href={current.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                    >
                      <span>{lang === 'vi' ? 'Mở trang thực tế' : 'Open live site'}</span>
                      <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={current.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    <GithubLogo size={20} weight="bold" aria-hidden="true" />
                    <span>{lang === 'vi' ? 'Xem mã nguồn GitHub' : 'Inspect GitHub code'}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="case-panel__visual">
              {/* Top Domain / Repository Strip */}
              <div className="case-visual-bar">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                  <GlobeSimple size={16} weight="bold" aria-hidden="true" />
                  <span>{current.domainLabel}</span>
                </span>
                <span className="num">
                  {current.id} / 0{PROJECTS.length}
                </span>
              </div>

              {current.screenshot ? (
                <>
                  <figure
                    className="case-capture-slot"
                    data-slot={`case-${current.id}`}
                    data-kind="product"
                    data-alt={t(current.screenshot.alt)}
                  >
                    <img
                      src={current.screenshot.src}
                      width={current.screenshot.width}
                      height={current.screenshot.height}
                      alt={t(current.screenshot.alt)}
                    />
                  </figure>

                  <div className="case-specs-strip">
                    {current.specs.slice(0, 2).map((spec) => (
                      <div key={spec.label.en} className="case-spec-cell">
                        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>
                          {t(spec.label)}
                        </p>
                        <p style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                          {t(spec.value)}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="case-blueprint-grid">
                  {current.specs.map((row) => (
                    <div key={row.label.en} className="case-blueprint-cell">
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>
                        {t(row.label)}
                      </span>
                      <strong style={{ fontSize: 'var(--text-md)' }}>{t(row.value)}</strong>
                    </div>
                  ))}
                </div>
              )}

              <div
                style={{
                  padding: 'var(--space-md) var(--space-lg)',
                  borderTop: 'var(--rule-bar) solid var(--color-rule)',
                  background: 'var(--color-ink)',
                  color: 'var(--color-paper)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 700,
                }}
              >
                {t(current.metric)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Filterable Brutal Boxed Index of Additional Repositories */}
      <section id="archive" className="sec-l" aria-labelledby="archive-heading">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="archive-heading">
              {lang === 'vi' ? 'DANH MỤC MÃ NGUỒN MỞ' : 'OPEN SOURCE INDEX'}
            </h2>
            <div>
              <p className="lead" style={{ marginBottom: 'var(--space-sm)' }}>
                {lang === 'vi'
                  ? 'Tám dự án chuyên sâu khác từ phòng chụp WebGL PWA, thanh toán VietQR đến Flutter.'
                  : 'Eight additional repositories covering WebGL PWAs, VietQR payments, and Flutter.'}
              </p>
              <a
                href={`${PERSONAL_INFO.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>
                  {lang === 'vi'
                    ? 'Mở toàn bộ 26 kho mã nguồn trên GitHub'
                    : 'Browse all 26 repositories on GitHub'}
                </span>
                <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            className="filter-strip"
            role="tablist"
            aria-label={lang === 'vi' ? 'Lọc danh mục mã nguồn mở' : 'Filter open source index'}
            data-reveal
          >
            {ARCHIVE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={archiveFilter === f.id}
                onClick={() => setArchiveFilter(f.id)}
                className="archive-tab"
              >
                {t(f.label)}
              </button>
            ))}
          </div>

          <div className="index-box" data-reveal>
            {visibleArchive.map((item) => (
              <a
                key={item.id}
                href={item.liveUrl ?? item.github}
                target="_blank"
                rel="noopener noreferrer"
                className="index-row"
              >
                <span className="index-row__num">{item.id}</span>

                <div style={{ display: 'grid', gap: 'var(--space-2xs)' }}>
                  <h3>{item.title}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2xs)' }}>
                    {item.stack.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontSize: 'var(--text-xs)',
                          color: 'var(--color-ink-2)',
                          fontWeight: 700,
                          paddingRight: 'var(--space-xs)',
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="index-row__summary" style={{ fontSize: 'var(--text-sm)' }}>
                  {t(item.summary)}
                </p>

                <span
                  className="num"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--space-xs)',
                    fontWeight: 700,
                    fontSize: 'var(--text-sm)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span>{item.period}</span>
                  <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
