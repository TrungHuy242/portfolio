import {
  TerminalWindow,
  Browsers,
  Database,
  ScanSmiley,
  ShieldCheck,
  GraduationCap,
} from '@phosphor-icons/react';
import { CAPABILITY_BLOCKS, PERSONAL_INFO } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import type { CapabilityBlock } from '@/types';

const renderIcon = (key: CapabilityBlock['iconKey']) => {
  switch (key) {
    case 'backend':
      return <TerminalWindow size={24} weight="bold" aria-hidden="true" />;
    case 'frontend':
      return <Browsers size={24} weight="bold" aria-hidden="true" />;
    case 'database':
      return <Database size={24} weight="bold" aria-hidden="true" />;
    case 'ai':
      return <ScanSmiley size={24} weight="bold" aria-hidden="true" />;
    case 'devops':
      return <ShieldCheck size={24} weight="bold" aria-hidden="true" />;
  }
};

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
              ? 'Năm tầng công nghệ được kiểm chứng trực tiếp qua đồ án tốt nghiệp và các hệ thống thực tế.'
              : 'Five technical layers applied directly across my graduation thesis and live systems.'}
          </p>
        </div>

        <div className="cells bento-capabilities" data-reveal>
          {/* Lead cell (spans 6 cols x 2 rows) */}
          <div className="cell bento-lead">
            <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                {renderIcon(lead.iconKey)}
                <h3>{t(lead.title)}</h3>
              </div>
              <p>{t(lead.summary)}</p>
            </div>

            <div className="tag-cluster">
              {lead.tags.map((tag) => (
                <span key={tag} className="tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Top-right half cell */}
          <div className="cell bento-half">
            <div style={{ display: 'grid', gap: 'var(--space-xs)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                {renderIcon(frontend.iconKey)}
                <h3>{t(frontend.title)}</h3>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-2)' }}>
                {t(frontend.summary)}
              </p>
            </div>

            <div className="tag-cluster">
              {frontend.tags.map((tag) => (
                <span key={tag} className="tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Contrast ink cell for Education */}
          <div className="cell cell--ink bento-half">
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <GraduationCap size={24} weight="bold" aria-hidden="true" />
              <h3>{t(PERSONAL_INFO.school)}</h3>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-paper-2)' }}>
              {t(PERSONAL_INFO.degree)}
            </p>
          </div>

          {/* Bottom three equal 4-col cells */}
          {rest.map((block) => (
            <div key={block.title.en} className="cell bento-third">
              <div style={{ display: 'grid', gap: 'var(--space-xs)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                  {renderIcon(block.iconKey)}
                  <h3>{t(block.title)}</h3>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-2)' }}>
                  {t(block.summary)}
                </p>
              </div>

              <div className="tag-cluster">
                {block.tags.map((tag) => (
                  <span key={tag} className="tech-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FloatingSkills;
