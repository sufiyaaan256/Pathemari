import { Sailboat, Sun, Moon, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Header({ scrolled, location, times, isDarkMode, setIsDarkMode }) {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <header className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-500 ${
      scrolled 
        ? 'h-16 sm:h-20 bg-white/40 dark:bg-emerald-950/40 backdrop-blur-3xl shadow-xl border-b border-brand/5' 
        : 'h-20 sm:h-28 bg-transparent border-b border-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-3 sm:gap-4 animate-fade-in-up">
          <div className="bg-brand p-2 rounded-xl shadow-lg shadow-brand/20 shrink-0">
            <Sailboat className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <h1 className="text-lg sm:text-2xl font-black leading-none tracking-tighter whitespace-nowrap">{t('header.title')}</h1>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4 animate-fade-in-up delay-100">
          <div className="flex items-center gap-3 sm:gap-6 mr-2 sm:mr-4">
            <div className="flex flex-col items-end">
              <span className="text-muted tracking-[0.3em] font-black hidden lg:inline">{location.country.name}</span>
              <span className="text-sm font-black tabular-nums hidden lg:inline">{times.abroad}</span>
            </div>
            <div className="w-px h-8 bg-brand/10 hidden lg:block" />
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-muted tracking-[0.3em] font-black">{t('header.kerala')}</span>
              <span className="text-sm font-black tabular-nums">{times.kerala}</span>
            </div>
          </div>

          <button 
            onClick={toggleLang}
            className={`p-2.5 sm:p-3 rounded-xl shadow-lg transition-all active:scale-90 flex items-center justify-center border-2 font-black text-xs sm:text-sm uppercase tracking-widest gap-2 backdrop-blur-md ${
              isDarkMode 
                ? 'bg-emerald-900/40 border-brand/30 text-emerald-400' 
                : 'bg-[#059669]/60 border-[#059669]/30 text-white shadow-brand/10'
            }`}
          >
            <Languages className="w-5 h-5" />
            <span className="hidden sm:inline">{lang === 'en' ? 'മല' : 'EN'}</span>
          </button>

          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2.5 sm:p-3 rounded-xl shadow-lg transition-all active:scale-90 flex items-center justify-center border-2 ${
              isDarkMode 
                ? 'bg-emerald-900/40 border-brand/30 text-amber-400' 
                : 'bg-emerald-50 border-brand/20 shadow-brand/10 text-brand'
            }`}
          >
            {isDarkMode ? <Sun className="w-5 h-5 animate-pulse" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
