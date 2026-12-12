import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SKILLS } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useLanguage } from '@/contexts/LanguageContext';
import type { LocalizedString, SkillCategory } from '@/types';

type FilterTab = 'all' | SkillCategory;

const SKILL_TABS: Array<{ id: FilterTab; label: LocalizedString; dotClass: string }> = [
  { id: 'all', label: { vi: 'Tất cả Công nghệ', en: 'All Stack' }, dotClass: 'bg-white' },
  { id: 'language', label: { vi: 'Ngôn ngữ', en: 'Languages' }, dotClass: 'bg-accent' },
  {
    id: 'frontend',
    label: { vi: 'Frontend & Mobile', en: 'Frontend & Mobile' },
    dotClass: 'bg-accent-2',
  },
  {
    id: 'backend',
    label: { vi: 'Backend & API', en: 'Backend & API' },
    dotClass: 'bg-emerald-400',
  },
  {
    id: 'ai_data',
    label: { vi: 'AI & Cơ sở dữ liệu', en: 'AI & Databases' },
    dotClass: 'bg-amber-400',
  },
  {
    id: 'devops',
    label: { vi: 'DevOps & Testing', en: 'DevOps & Testing' },
    dotClass: 'bg-rose-400',
  },
];

const getCategoryMeta = (category: SkillCategory) => {
  switch (category) {
    case 'language':
      return {
        text: 'text-accent',
        border: 'border-accent/35',
        bg: 'bg-accent/10',
        label: 'Language',
      };
    case 'frontend':
      return {
        text: 'text-accent-2',
        border: 'border-accent-2/35',
        bg: 'bg-accent-2/10',
        label: 'Frontend / Mobile',
      };
    case 'backend':
      return {
        text: 'text-emerald-400',
        border: 'border-emerald-400/35',
        bg: 'bg-emerald-400/10',
        label: 'Backend & API',
      };
    case 'ai_data':
      return {
        text: 'text-amber-300',
        border: 'border-amber-400/35',
        bg: 'bg-amber-400/10',
        label: 'AI & Database',
      };
    case 'devops':
      return {
        text: 'text-rose-300',
        border: 'border-rose-400/35',
        bg: 'bg-rose-400/10',
        label: 'DevOps & QA',
      };
  }
};

const FloatingSkills = () => {
  const container = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const visibleSkills =
    activeTab === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === activeTab);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.skill-float').forEach((el, idx) => {
          gsap.to(el, {
            y: idx % 2 === 0 ? 7 : -7,
            duration: 2.6 + (idx % 4) * 0.4,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
            delay: (idx % 5) * -0.4,
          });
        });
      }, container);

      return () => ctx.revert();
    },
    { scope: container, dependencies: [prefersReducedMotion, activeTab] },
  );

  return (
    <section
      id="skills"
      className="py-20 sm:py-32 px-4 sm:px-6 md:px-12 border-y border-white/5 bg-black/50 relative z-10 overflow-hidden"
      ref={container}
      aria-label="Skills"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 w-[320px] sm:w-[520px] h-[320px] sm:h-[520px] bg-accent/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1320px] mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-[10px] sm:text-xs text-accent font-bold tracking-[0.25em] uppercase mb-3">
            {lang === 'vi' ? 'Hệ Sinh Thái Công Nghệ' : 'Engineering Tech Stack'}
          </h2>
          <h3 className="text-3xl sm:text-5xl md:text-6xl font-display font-black uppercase tracking-tight mb-4">
            {lang === 'vi' ? (
              <>
                KỸ NĂNG &amp; <span className="text-stroke">CÔNG CỤ</span>
              </>
            ) : (
              <>
                SKILLS &amp; <span className="text-stroke">TOOLING</span>
              </>
            )}
          </h3>
          <p className="text-xs sm:text-sm text-white/50 max-w-xl mx-auto">
            {lang === 'vi'
              ? 'Các công nghệ nổi bật (viền sáng) là stack chủ lực được mình áp dụng trực tiếp vào các dự án lớn và đồ án tốt nghiệp.'
              : 'Highlighted badges indicate primary production technologies used across my flagship repositories and graduation thesis.'}
          </p>
        </div>

        {/* Interactive Category Tabs (accessible on both Desktop & Mobile tap) */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-12">
          {SKILL_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono inline-flex items-center gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white text-black font-bold shadow-lg'
                    : 'bg-white/5 text-white/65 border border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${tab.dotClass}`} />
                <span>{t(tab.label)}</span>
              </button>
            );
          })}
        </div>

        {/* Structured + Floating Skill Cards (prioritizes true proficiency over random index % 4) */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 md:gap-5">
          {visibleSkills.map((skill) => {
            const meta = getCategoryMeta(skill.category);
            return (
              <div key={skill.name} className="skill-float">
                <div
                  className={`group relative px-4 sm:px-6 py-3 sm:py-4 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
                    skill.featured
                      ? `${meta.border} bg-white/[0.06] hover:bg-white/[0.1] shadow-[0_0_24px_rgba(34,211,238,0.06)]`
                      : 'border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-display font-black tracking-tight ${
                        skill.featured
                          ? 'text-lg sm:text-2xl md:text-3xl text-white'
                          : 'text-base sm:text-xl text-white/70 group-hover:text-white'
                      }`}
                    >
                      {skill.name}
                    </span>
                    {skill.featured && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider rounded bg-accent/15 text-accent font-bold">
                        Core
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-3 text-[11px] font-mono">
                    <span className="text-white/50">{skill.fullName}</span>
                    <span className={`${meta.text} font-semibold`}>{meta.label}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FloatingSkills;
