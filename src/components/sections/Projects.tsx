import { useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, GithubLogo, CheckFat } from '@phosphor-icons/react';
import { PROJECTS, ARCHIVE_PROJECTS, PERSONAL_INFO } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const Projects = () => {
  const { lang, t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = PROJECTS[selectedIndex];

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
      {/* Section 2: Six Flagship Case Studies Switcher */}
      <section id="projects" className="sec-m band-paper-2" aria-labelledby="projects-heading">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="projects-heading">
              {lang === 'vi' ? 'SÁU HỆ THỐNG CHỦ LỰC' : 'SIX SELECTED SYSTEMS'}
            </h2>
            <p className="lead">
              {lang === 'vi'
                ? 'Chọn từng dự án để xem màn hình thực tế, thông số kiến trúc và kho mã nguồn.'
                : 'Select a system to inspect its live capture, architecture specs, and repository.'}
            </p>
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
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-muted)',
                  }}
                >
                  <span>{t(current.role)}</span>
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
                    <span
                      key={item}
                      style={{
                        padding: 'var(--space-2xs) var(--space-sm)',
                        border: 'var(--rule-hair) solid var(--color-rule)',
                        background: 'var(--color-paper-2)',
                        fontSize: 'var(--text-xs)',
                        fontWeight: 700,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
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
              {current.screenshot ? (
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
              ) : (
                <div
                  style={{
                    padding: 'var(--space-xl)',
                    display: 'grid',
                    gap: 'var(--space-md)',
                  }}
                >
                  <p style={{ fontWeight: 700, fontSize: 'var(--text-lg)' }}>
                    {lang === 'vi' ? 'Thông số kiến trúc hệ thống' : 'System architecture profile'}
                  </p>
                  <dl style={{ display: 'grid', gap: 'var(--space-sm)', margin: 0 }}>
                    {current.specs.map((row) => (
                      <div
                        key={row.label.en}
                        style={{
                          paddingTop: 'var(--space-sm)',
                          borderTop: 'var(--rule-hair) solid var(--color-rule)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: 'var(--space-md)',
                        }}
                      >
                        <dt style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                          {t(row.label)}
                        </dt>
                        <dd
                          style={{
                            margin: 0,
                            fontSize: 'var(--text-sm)',
                            color: 'var(--color-ink-2)',
                            textAlign: 'right',
                          }}
                        >
                          {t(row.value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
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

      {/* Section 3: Brutal Boxed Index of Additional Repositories */}
      <section id="archive" className="sec-l" aria-labelledby="archive-heading">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="archive-heading">
              {lang === 'vi' ? 'DANH MỤC MÃ NGUỒN MỞ' : 'OPEN SOURCE INDEX'}
            </h2>
            <div>
              <p className="lead" style={{ marginBottom: 'var(--space-sm)' }}>
                {lang === 'vi'
                  ? 'Tám dự án chuyên sâu khác trải dài từ WebGL PWA, tự động hóa VietQR đến Flutter.'
                  : 'Eight additional repositories covering WebGL PWAs, VietQR automation, and Flutter.'}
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

          <div className="index-box" data-reveal>
            {ARCHIVE_PROJECTS.map((item) => (
              <a
                key={item.id}
                href={item.liveUrl ?? item.github}
                target="_blank"
                rel="noopener noreferrer"
                className="index-row"
              >
                <span className="index-row__num">{item.id}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                    {item.stack}
                  </p>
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
