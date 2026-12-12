import { GraduationCap, Users, Cpu, Rocket, ArrowUpRight } from 'lucide-react';
import { EDUCATION, JOURNEY_MILESTONES } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import type { JourneyMilestone } from '@/types';

const getMilestoneBadgeStyle = (type: JourneyMilestone['type']) => {
  switch (type) {
    case 'thesis':
      return {
        icon: Cpu,
        classes: 'bg-accent/10 border-accent/35 text-accent',
      };
    case 'commercial':
      return {
        icon: Rocket,
        classes: 'bg-emerald-500/10 border-emerald-400/35 text-emerald-400',
      };
    case 'leadership':
      return {
        icon: Users,
        classes: 'bg-accent-2/10 border-accent-2/35 text-accent-2',
      };
    case 'education':
      return {
        icon: GraduationCap,
        classes: 'bg-blue-500/10 border-blue-400/35 text-blue-300',
      };
  }
};

const Experience = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="experience"
      className="py-20 sm:py-32 px-4 sm:px-6 md:px-12 relative z-10 border-t border-white/5"
      aria-label="Experience & Journey"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-8 sm:gap-12">
        {/* Left sticky column */}
        <div className="col-span-12 lg:col-span-4 relative">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-[10px] sm:text-xs text-accent font-bold tracking-[0.25em] uppercase mb-4">
              {lang === 'vi' ? 'Chặng Đường Phát Triển' : 'Engineering Journey'}
            </h2>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase leading-none pb-3">
              <span className="exp-title inline-block">
                {lang === 'vi' ? 'HÀNH TRÌNH' : 'EXPERIENCE'}
              </span>
            </h3>
            <p className="text-white/55 mt-4 max-w-sm text-xs sm:text-sm leading-relaxed">
              {lang === 'vi'
                ? 'Các cột mốc thực chiến từ giảng đường Đại học, vai trò dẫn dắt nhóm Scrum đến xây dựng Đồ án Tốt nghiệp AI và sản phẩm thương mại thực tế.'
                : 'Key milestones spanning university engineering, Scrum team leadership, AI graduation thesis research, and live commercial web delivery.'}
            </p>

            {/* Education summary card */}
            <div className="mt-7 p-5 sm:p-6 bg-white/[0.03] border border-white/10 rounded-xl">
              <div className="flex items-center gap-2.5 mb-3">
                <GraduationCap size={18} className="text-accent flex-shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/80">
                  {lang === 'vi' ? 'Học vấn chính quy' : 'Academic Background'}
                </h4>
              </div>
              <div className="text-base sm:text-lg font-display font-bold text-white">
                {t(EDUCATION.major)}
              </div>
              <div className="text-xs sm:text-sm text-white/60 mt-1">{t(EDUCATION.school)}</div>
              <div className="text-xs text-accent font-mono mt-2">{EDUCATION.period}</div>
              <div className="text-[11px] text-emerald-400/90 font-mono mt-1.5">
                {t(EDUCATION.status)}
              </div>
            </div>
          </div>
        </div>

        {/* Right scrolling column — Chronological Milestones (zero redundant project copy-paste) */}
        <div className="col-span-12 lg:col-span-8 relative">
          <div className="hidden sm:block absolute left-4 top-4 bottom-4 w-[1px] bg-gradient-to-b from-accent/50 via-accent-2/30 to-transparent" />

          <div className="flex flex-col gap-6 sm:gap-8">
            {JOURNEY_MILESTONES.map((item, i) => {
              const badgeStyle = getMilestoneBadgeStyle(item.type);
              const Icon = badgeStyle.icon;

              return (
                <div key={i} className="exp-card relative sm:pl-12">
                  {/* Timeline node */}
                  <div className="hidden sm:flex absolute left-[9px] top-8 w-3 h-3 rounded-full bg-bg border-2 border-accent shadow-[0_0_12px_rgba(34,211,238,0.6)]" />

                  <div className="group bg-surface/90 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-8 hover:border-accent/35 transition-colors duration-500 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="text-accent text-xs sm:text-sm font-bold font-mono tracking-wider">
                        {item.period}
                      </span>

                      <div
                        className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-full text-[10px] font-bold uppercase tracking-wider ${badgeStyle.classes}`}
                      >
                        <Icon size={12} />
                        <span>{t(item.badge)}</span>
                      </div>
                    </div>

                    <h4 className="text-xl sm:text-2xl font-display font-bold text-white mb-1.5">
                      {t(item.title)}
                    </h4>
                    <p className="text-xs sm:text-sm text-white/50 uppercase tracking-wider font-mono mb-4">
                      {t(item.organization)}
                    </p>

                    <p className="text-sm sm:text-base text-white/75 leading-relaxed font-light mb-5">
                      {t(item.description)}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                      {item.metrics && (
                        <div className="flex flex-wrap gap-2">
                          {item.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-white/70"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      )}

                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:text-white transition-colors"
                        >
                          <span>{lang === 'vi' ? 'Xem minh chứng' : 'Verify Project'}</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
