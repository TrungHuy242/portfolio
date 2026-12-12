import { ArrowUp, Github } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="py-6 sm:py-8 px-4 sm:px-6 md:px-12 border-t border-white/10 relative z-10 bg-black flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] sm:text-xs font-mono tracking-wider text-white/40 uppercase text-center md:text-left">
      <div className="flex items-center gap-3">
        <span>
          © {new Date().getFullYear()} {PERSONAL_INFO.name}
        </span>
        <span className="hidden sm:inline text-white/15">•</span>
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 text-white/50 hover:text-accent transition-colors"
        >
          <Github size={13} />
          <span>@TrungHuy242</span>
        </a>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 text-accent/70">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {lang === 'vi' ? 'Trạng thái: Sẵn sàng nhận việc' : 'Status: Open to Work'}
        </span>
        <span className="text-white/45">{t(PERSONAL_INFO.location)}</span>
        <a
          href="#"
          className="inline-flex items-center gap-1 text-white/60 hover:text-white transition-colors px-2.5 py-1 border border-white/10 rounded-full"
          aria-label={lang === 'vi' ? 'Lên đầu trang' : 'Back to top'}
        >
          <ArrowUp size={12} />
          <span>TOP</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
