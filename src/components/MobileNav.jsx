import { Home, TrendingUp, Newspaper, Radio, ShoppingBag, Calendar, PhoneCall, Shield } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const navItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'rates', icon: TrendingUp, label: 'Rates' },
  { id: 'news', icon: Newspaper, label: 'News' },
  { id: 'radio', icon: Radio, label: 'Radio' },
  { id: 'offers', icon: ShoppingBag, label: 'Offers' },
  { id: 'calendar', icon: Calendar, label: 'Calendar' },
  { id: 'emergency', icon: PhoneCall, label: 'Emergency' },
  { id: 'documents', icon: Shield, label: 'Docs' },
];

export default function MobileNav() {
  const [activeItem, setActiveItem] = useState('home');
  const scrollRef = useRef(null);

  const scrollToSection = (id) => {
    let element;
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      element = document.getElementById(id);
      if (element) {
        const offset = 100;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    setActiveItem(id);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      if (scrollPosition < 500) {
        setActiveItem('home');
        return;
      }

      for (let i = navItems.length - 1; i >= 1; i--) {
        const element = document.getElementById(navItems[i].id);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveItem(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-[99999] px-6 pb-8 pointer-events-none flex justify-center animate-fade-in-up">
      <div className="glass !p-2 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-white/30 dark:border-white/10 pointer-events-auto w-full max-w-[400px] backdrop-blur-3xl bg-white/80 dark:bg-slate-900/80 !rounded-[2.5rem] relative overflow-hidden">
        {/* Subtle scroll indicator glow */}
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/20 dark:from-black/20 to-transparent pointer-events-none z-10" />
        
        <div 
          ref={scrollRef}
          className="flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth px-2 py-0.5 relative z-0"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-full transition-all duration-500 whitespace-nowrap flex-shrink-0 relative ${
                  isActive 
                    ? 'text-brand bg-brand/10 shadow-sm' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/30'
                }`}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-brand/5 rounded-full animate-pulse" />
                )}
                <Icon className={`w-4 h-4 transition-all duration-500 relative z-10 ${isActive ? 'scale-110 stroke-[2.5px] text-brand' : 'scale-100 opacity-60'}`} />
                <span className={`text-[10px] font-black uppercase tracking-widest transition-all duration-500 relative z-10 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
