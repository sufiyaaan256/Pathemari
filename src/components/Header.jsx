import { Leaf, Sun, Moon } from 'lucide-react';

export default function Header({ scrolled, location, times, isDarkMode, setIsDarkMode }) {
  return (
    <header className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-700 ${
      scrolled 
        ? 'py-2 sm:py-3 bg-white/20 dark:bg-emerald-950/30 backdrop-blur-3xl shadow-xl shadow-brand/5 border-b border-brand/5' 
        : 'py-4 sm:py-6 bg-transparent border-b border-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-4 animate-fade-in-up">
          <div className="bg-brand p-1.5 sm:p-2 rounded-xl shadow-lg shadow-brand/20">
            <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black leading-none tracking-tight">Pravasi</h1>
            <p className="text-[9px] sm:text-[10px] font-black text-brand uppercase tracking-[0.1em] mt-0.5">Dashboard</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-6 animate-fade-in-up delay-100">
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="flex flex-col items-end">
              <span className="text-muted tracking-[0.3em] font-black hidden lg:inline">{location.country.name}</span>
              <span className="text-sm font-black tabular-nums hidden lg:inline">{times.abroad}</span>
            </div>
            <div className="w-px h-8 bg-brand/10 hidden lg:block" />
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-muted tracking-[0.3em] font-black">Kerala</span>
              <span className="text-sm font-black tabular-nums">{times.kerala}</span>
            </div>
          </div>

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
