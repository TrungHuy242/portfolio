import { ArrowUpRight, Github, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero = () => {
  const { lang, t } = useLanguage();
  const featured = PROJECTS[0];

  return (
    <section
      id="hero"
      className="min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 md:px-12 pb-14 flex flex-col justify-center relative z-10 overflow-hidden"
      aria-label="Hero"
    >
      <div className="grid grid-cols-12 gap-6 lg:gap-10 w-full max-w-[1600px] mx-auto items-center">
        {/* Left Column */}
        <div className="col-span-12 lg:col-span-7 flex flex-col justify-center z-20">
          <div className="hero-text-container relative">
            {/* Subtitle badge */}
            <div className="mb-5 sm:mb-6 inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 border border-accent/35 bg-accent/5 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.14em] text-accent uppercase">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span>{t(PERSONAL_INFO.subtitle)}</span>
            </div>

            <h1 className="hero-title font-display text-[54px] sm:text-[76px] md:text-[104px] xl:text-[138px] leading-[0.86] font-black tracking-tighter">
              TRUNG
              <br />
              <span className="text-stroke hover:text-stroke-cyan transition-colors duration-500">
                HUY
              </span>
            </h1>

            <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono text-white/55">
              <span className="text-accent font-semibold">{PERSONAL_INFO.role}</span>
              <span>•</span>
              <span>TypeScript / React / Next.js</span>
              <span>•</span>
              <span>FastAPI / Django / Node.js</span>
            </div>

            <div className="mt-5 sm:mt-7 max-w-xl hero-desc opacity-0 transform translate-y-8">
              <p className="text-base sm:text-lg text-white/75 font-light leading-relaxed">
                {t(PERSONAL_INFO.heroTagline)}
              </p>

              <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#projects"
                  className="px-6 sm:px-8 py-3.5 bg-white text-black font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-accent hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
                >
                  <span>{lang === 'vi' ? 'Xem Dự Án Nổi Bật' : 'Explore Projects'}</span>
                  <ArrowUpRight size={16} strokeWidth={2.5} />
                </a>
                <a
                  href="#contact"
                  className="px-6 sm:px-8 py-3.5 border border-white/25 text-xs sm:text-sm tracking-wider uppercase hover:border-white hover:bg-white/10 transition-all inline-block font-semibold"
                >
                  {lang === 'vi' ? 'Liên Hệ Ngay' : 'Contact Me'}
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 border border-white/10 bg-white/5 hover:border-accent/50 text-white/75 hover:text-white transition-all inline-flex items-center gap-2 text-xs font-mono"
                >
                  <Github size={15} className="text-accent" />
                  <span>26 Repos • 750+ Contribs</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Featured Flagship System & Architecture Telemetry */}
        <div className="col-span-12 lg:col-span-5 relative mt-4 lg:mt-0 flex flex-col gap-4">
          {/* Primary Featured Project Showcase (16:10 exact frame — no awkward cropping) */}
          <div className="hero-card-1 relative w-full bg-[#0d111a] border border-white/15 rounded-xl p-2 sm:p-2.5 shadow-2xl group opacity-0 transform translate-y-10">
            <div className="flex items-center justify-between px-2 pb-2 text-[11px] font-mono text-white/50">
              <span className="inline-flex items-center gap-1.5 text-accent font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {lang === 'vi' ? 'ĐỒ ÁN TIÊU BIỂU #01' : 'FLAGSHIP SYSTEM #01'}
              </span>
              <span>{t(featured.badge)}</span>
            </div>

            <a
              href="#projects"
              className="block relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-[#070a10] border border-white/10"
            >
              <img
                src={featured.image}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                alt={featured.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-5">
                <h2 className="text-lg sm:text-xl font-display font-bold text-white flex items-center justify-between">
                  <span>{featured.title}</span>
                  <ArrowUpRight
                    size={18}
                    className="text-accent transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </h2>
                <p className="text-xs text-white/70 line-clamp-1 mt-1">{t(featured.description)}</p>
              </div>
            </a>
          </div>

          {/* Secondary Engineering Proof Card */}
          <div className="hero-card-2 bg-surface/90 backdrop-blur-xl border border-white/10 rounded-xl p-4 sm:p-5 shadow-xl opacity-0 transform translate-y-8">
            <div className="text-[11px] font-mono uppercase tracking-widest text-white/45 mb-3">
              {lang === 'vi'
                ? 'Năng lực Kỹ thuật Đã Kiểm chứng trên GitHub'
                : 'Verified Engineering Capabilities'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-accent flex-shrink-0" />
                <span>React 19 / Next.js 16 + TypeScript</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-accent flex-shrink-0" />
                <span>FastAPI, Django 5 &amp; Express 5</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-accent-2 flex-shrink-0" />
                <span>OpenCV / MediaPipe &amp; Gemini AI</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" />
                <span>Docker, CI/CD &amp; 1,400+ Auto Tests</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hidden sm:flex absolute bottom-6 left-6 md:left-12 items-center gap-3 text-[10px] tracking-[0.3em] font-medium text-white/35 uppercase"
        aria-hidden="true"
      >
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/40 to-transparent" />
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;
