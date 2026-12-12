import { CAPABILITY_BLOCKS, PERSONAL_INFO } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const FloatingSkills = () => {
  const { lang, t } = useLanguage();
  const lead = CAPABILITY_BLOCKS[0];
  const frontend = CAPABILITY_BLOCKS[1];
  const rest = CAPABILITY_BLOCKS.slice(2);

  return (
    <section id="skills" className="sec-m" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="skills-heading">
            {lang === 'vi' ? 'NĂNG LỰC KỸ THUẬT' : 'WHAT I BUILD WITH'}
          </h2>
          <p className="lead">
            {lang === 'vi'
              ? 'Năm nhóm công nghệ được áp dụng trực tiếp trong đồ án tốt nghiệp và các dự án thương mại.'
              : 'Five technical layers used directly across my graduation thesis and commercial work.'}
          </p>
        </div>

        <div className="cells bento-capabilities" data-reveal>
          {/* Lead cell (spans 6 cols x 2 rows) */}
          <div className="cell bento-lead">
            <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
              <h3>{t(lead.title)}</h3>
              <p>{t(lead.summary)}</p>
            </div>

            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'grid',
                gap: 'var(--space-xs)',
                borderTop: 'var(--rule-hair) solid var(--color-rule)',
                paddingTop: 'var(--space-md)',
              }}
            >
              {lead.items.map((line) => (
                <li key={line} style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          {/* Top-right half cell */}
          <div className="cell bento-half" style={{ display: 'grid', gap: 'var(--space-sm)' }}>
            <h3>{t(frontend.title)}</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-2)' }}>
              {t(frontend.summary)}
            </p>
            <p style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
              {frontend.items.join(' / ')}
            </p>
          </div>

          {/* Contrast ink cell for Education */}
          <div
            className="cell cell--ink bento-half"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 'var(--space-sm)',
            }}
          >
            <h3>{t(PERSONAL_INFO.school)}</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-paper-2)' }}>
              {t(PERSONAL_INFO.degree)}
            </p>
          </div>

          {/* Bottom three equal 4-col cells */}
          {rest.map((block) => (
            <div
              key={block.title.en}
              className="cell bento-third"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 'var(--space-md)',
              }}
            >
              <div style={{ display: 'grid', gap: 'var(--space-xs)' }}>
                <h3>{t(block.title)}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-2)' }}>
                  {t(block.summary)}
                </p>
              </div>
              <p
                style={{
                  paddingTop: 'var(--space-sm)',
                  borderTop: 'var(--rule-hair) solid var(--color-rule)',
                  fontWeight: 700,
                  fontSize: 'var(--text-sm)',
                }}
              >
                {block.items.join(' / ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FloatingSkills;
