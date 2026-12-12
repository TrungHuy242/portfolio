import { useState, useEffect } from 'react';
import { ArrowUpRight, Github, Check, FolderGit2 } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, ARCHIVE_PROJECTS, PROJECT_CATEGORIES, PERSONAL_INFO } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProjectCategory } from '@/types';

const Projects = () => {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeCategory, lang]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-32 px-4 sm:px-6 md:px-12 relative z-10 bg-[#020202] border-t border-white/5"
      aria-label="Projects"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <h2 className="text-[10px] sm:text-xs text-accent-2 font-bold tracking-[0.25em] uppercase mb-3">
              {lang === 'vi'
                ? 'Dự Án Chủ Lực (2025 — 2026)'
                : 'Selected Flagship Work (2025 — 2026)'}
            </h2>
            <h3 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black uppercase tracking-tight">
              {lang === 'vi' ? (
                <>
                  DỰ ÁN <span className="text-stroke">TIÊU BIỂU</span>
                </>
              ) : (
                <>
                  FEATURED <span className="text-stroke">PROJECTS</span>
                </>
              )}
            </h3>
          </div>

          {/* Category filter pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label={lang === 'vi' ? 'Lọc dự án theo lĩnh vực' : 'Filter projects by category'}
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-accent text-black font-bold shadow-[0_0_20px_rgba(34,211,238,0.3)]'
                      : 'bg-white/5 text-white/60 border border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Flagship Project Bento Grid */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 sm:gap-y-16">
          {filteredProjects.map((proj) => {
            const spanClass =
              activeCategory === 'all'
                ? proj.gridClass.replace('col-span-12 ', '')
                : 'md:col-span-6';

            return (
              <article
                key={proj.id}
                className={`project-card group col-span-12 ${spanClass} bg-[#090b10] border border-white/10 hover:border-accent/40 rounded-2xl overflow-hidden flex flex-col transition-colors duration-500`}
              >
                {/* Mockup Preview Image */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#06080d] border-b border-white/10">
                  <img
                    src={proj.image}
                    alt={`${proj.title} UI preview`}
                    className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Top metric badge */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-accent font-semibold">
                    {t(proj.badge)}
                  </div>

                  {/* Project Index Pill */}
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-xs font-mono text-white/60">
                    #{proj.id}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-7 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 sm:gap-3 mb-2.5 flex-wrap text-xs">
                      <span className="text-accent font-bold tracking-wider uppercase">
                        {t(proj.role)}
                      </span>
                      <span className="text-white/25">•</span>
                      <span className="text-white/50 font-mono">{proj.period}</span>
                    </div>

                    <h4 className="text-2xl sm:text-3xl font-display font-bold mb-2.5 text-white group-hover:text-accent transition-colors">
                      {proj.title}
                    </h4>

                    <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed mb-5">
                      {t(proj.description)}
                    </p>

                    {/* Engineering Highlights (previously hidden in old code!) */}
                    <ul className="space-y-2 mb-6">
                      {proj.highlights[lang].map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-white/65 leading-relaxed"
                        >
                          <Check
                            size={15}
                            className="text-accent flex-shrink-0 mt-1"
                            strokeWidth={2.5}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
                      {proj.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="px-2.5 py-1 text-[11px] font-mono border border-white/10 rounded-md text-white/75 bg-white/[0.04]"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>

                    {/* Explicit Action Links (works great on both Desktop & Mobile) */}
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-lg bg-accent text-black font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 hover:bg-white transition-colors"
                        >
                          <span>{lang === 'vi' ? 'Trải nghiệm Live' : 'Live Demo'}</span>
                          <ArrowUpRight size={15} strokeWidth={2.5} />
                        </a>
                      )}
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg border border-white/20 bg-white/5 hover:border-white/50 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-all"
                      >
                        <Github size={14} />
                        <span>{lang === 'vi' ? 'Mã nguồn GitHub' : 'Source Code'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Open Source Archive — Showcasing breadth across the other 20 repositories */}
        <div className="mt-20 sm:mt-28 pt-14 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-accent mb-2">
                <FolderGit2 size={15} />
                <span>
                  {lang === 'vi'
                    ? 'Kho Lưu Trữ Mã Nguồn Mở Khác'
                    : 'Additional Open-Source Repositories'}
                </span>
              </div>
              <h4 className="text-2xl sm:text-3xl font-display font-bold">
                {lang === 'vi'
                  ? 'Các Dự Án Đáng Chú Ý Khác Trên GitHub'
                  : 'Other Notable Engineering Projects'}
              </h4>
            </div>

            <a
              href={`${PERSONAL_INFO.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-accent hover:text-white transition-colors"
            >
              <span>
                {lang === 'vi'
                  ? 'Xem toàn bộ 26 repositories trên GitHub'
                  : 'View all 26 repositories on GitHub'}
              </span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {ARCHIVE_PROJECTS.map((item) => (
              <div
                key={item.title}
                className="group p-5 sm:p-6 rounded-xl bg-white/[0.025] border border-white/10 hover:border-accent/35 hover:bg-white/[0.04] transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h5 className="text-lg font-display font-bold text-white group-hover:text-accent transition-colors">
                      {item.title}
                    </h5>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[11px] font-mono text-white/40">{item.period}</span>
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-md bg-white/5 hover:bg-white hover:text-black text-white/70 transition-colors"
                        aria-label={`GitHub repository for ${item.title}`}
                      >
                        <Github size={14} />
                      </a>
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-md bg-accent/15 hover:bg-accent hover:text-black text-accent transition-colors"
                          aria-label={`Live demo for ${item.title}`}
                        >
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                    {t(item.summary)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {item.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[10px] font-mono rounded bg-black/50 border border-white/10 text-white/55"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
