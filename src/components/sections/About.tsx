import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION, KEY_STATS } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const [portraitError, setPortraitError] = useState(false);
  const { lang, t } = useLanguage();

  return (
    <section
      id="about"
      className="py-20 sm:py-32 px-4 sm:px-6 md:px-12 relative z-10 border-t border-white/5 bg-[#030303]"
      aria-label="About me"
    >
      <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-10 sm:gap-12 items-center">
        {/* Portrait with dark studio blending & non-clipped circular SVG badge */}
        <div className="col-span-12 md:col-span-5 relative flex justify-center md:justify-start">
          <div className="about-img-wrapper relative w-[220px] sm:w-[270px] md:w-[310px] lg:w-[350px] aspect-[3/4] border border-white/15 p-2.5 bg-[#080a0f] transform -rotate-2 group">
            {/* Inner image container carries overflow-hidden so outer badge is never clipped */}
            <div className="w-full h-full relative overflow-hidden bg-[#0d1117]">
              {portraitError ? (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-6xl font-display font-black text-white/20">TH</span>
                </div>
              ) : (
                <>
                  <img
                    src="/images/portrait.jpg"
                    alt={`Ảnh chân dung ${PERSONAL_INFO.name}`}
                    className="w-full h-full object-cover grayscale contrast-110 brightness-90 group-hover:grayscale-0 group-hover:brightness-95 group-hover:scale-105 transition-all duration-700"
                    loading="lazy"
                    onError={() => setPortraitError(true)}
                  />
                  {/* Studio vignette softens the bright white ID photo background into the dark frame */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 38%, rgba(5,5,5,0) 40%, rgba(5,5,5,0.72) 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent pointer-events-none" />
                </>
              )}
            </div>

            {/* Circular SVG Text Badge — always readable, never upside-down blocks, never clipped */}
            <div
              className="absolute -bottom-7 -right-7 sm:-bottom-8 sm:-right-8 w-24 h-24 sm:w-28 sm:h-28 bg-[#07090e]/95 backdrop-blur-md border border-accent/35 rounded-full flex items-center justify-center z-20 shadow-2xl"
              aria-label="Open to work"
            >
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full animate-[spin_14s_linear_infinite]"
              >
                <defs>
                  <path
                    id="openToWorkCircle"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text
                  fill="#22d3ee"
                  fontSize="10.2"
                  fontWeight="700"
                  letterSpacing="2.35"
                  className="uppercase font-mono"
                >
                  <textPath href="#openToWorkCircle" startOffset="0%">
                    OPEN TO WORK • FULLSTACK DEV •
                  </textPath>
                </text>
              </svg>
              <span className="absolute w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_14px_#34d399]" />
            </div>
          </div>
        </div>

        {/* Text content */}
        <div className="col-span-12 md:col-span-7 flex flex-col justify-center pt-6 md:pt-0">
          <h2 className="text-xs text-accent font-bold tracking-[0.3em] uppercase mb-4 sm:mb-5">
            {lang === 'vi' ? 'Giới Thiệu Bản Thân' : 'Who Am I'}
          </h2>

          {lang === 'vi' ? (
            <h3 className="about-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight leading-[1.12] mb-6">
              BIẾN Ý TƯỞNG THÀNH
              <br />
              <span className="text-stroke">HỆ THỐNG</span> THỰC TẾ &amp;
              <br />
              BỀN VỮNG.
            </h3>
          ) : (
            <h3 className="about-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight leading-[1.1] mb-6">
              ENGINEERING IDEAS
              <br />
              INTO <span className="text-stroke">PRODUCTION</span>
              <br />
              SYSTEMS.
            </h3>
          )}

          <div className="about-text space-y-4 max-w-2xl mb-8">
            <p className="text-base sm:text-lg text-white/85 font-normal leading-relaxed">
              {t(PERSONAL_INFO.bio)}
            </p>
            <p className="text-sm sm:text-base text-white/60 font-light leading-relaxed">
              {t(PERSONAL_INFO.bioSecondary)}
            </p>
          </div>

          {/* GitHub-verified Key stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-8 max-w-xl py-4 px-5 rounded-xl bg-white/[0.03] border border-white/10">
            {KEY_STATS.map((stat) => (
              <div key={stat.value}>
                <div className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-accent">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider mt-1 font-mono">
                  {t(stat.label)}
                </div>
              </div>
            ))}
          </div>

          {/* Education badge */}
          <div className="inline-flex items-start sm:items-center gap-3.5 px-4 sm:px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl max-w-xl">
            <div className="w-9 h-9 rounded-lg bg-accent-2/15 border border-accent-2/30 flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0">
              <GraduationCap size={18} className="text-accent-2" />
            </div>
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-bold text-white">{t(EDUCATION.school)}</div>
              <div className="text-xs text-white/65 mt-0.5">
                {t(EDUCATION.major)} •{' '}
                <span className="text-accent font-mono">{EDUCATION.period}</span>
              </div>
              <div className="text-[11px] text-emerald-400/90 font-mono mt-1">
                {t(EDUCATION.status)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
