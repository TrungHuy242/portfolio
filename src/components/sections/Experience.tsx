import { JOURNEY_RECORDS } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const Experience = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="experience" className="sec-s band-paper-2" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="experience-heading">
            {lang === 'vi' ? 'QUÁ TRÌNH ĐÀO TẠO & LÀM VIỆC NHÓM' : 'ACADEMIC & TEAM RECORD'}
          </h2>
          <p className="lead">
            {lang === 'vi'
              ? 'Các cột mốc điều phối nhóm phần mềm và bảo vệ đồ án tại Đại học Kiến Trúc Đà Nẵng.'
              : 'Team leadership and engineering milestones at Danang Architecture University.'}
          </p>
        </div>

        <div className="index-box" data-reveal>
          {JOURNEY_RECORDS.map((row) => (
            <div key={row.period} className="journey-row">
              <div style={{ display: 'grid', gap: 'var(--space-2xs)' }}>
                <p className="num" style={{ fontWeight: 900, fontSize: 'var(--text-lg)' }}>
                  {row.period}
                </p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  {t(row.place)}
                </p>
                <span
                  style={{
                    justifySelf: 'start',
                    marginTop: 'var(--space-2xs)',
                    padding: 'var(--space-3xs) var(--space-xs)',
                    background: 'var(--color-accent)',
                    color: 'var(--color-accent-ink)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 700,
                  }}
                >
                  {t(row.roleBadge)}
                </span>
              </div>

              <h3>{t(row.title)}</h3>

              <p style={{ fontSize: 'var(--text-md)', color: 'var(--color-ink-2)' }}>
                {t(row.detail)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
