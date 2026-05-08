import { Home, TrendingUp, Newspaper, Radio, ShoppingBag, Calendar, PhoneCall } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const navItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'rates', icon: TrendingUp, label: 'Rates' },
  { id: 'news', icon: Newspaper, label: 'News' },
  { id: 'radio', icon: Radio, label: 'Radio' },
  { id: 'offers', icon: ShoppingBag, label: 'Offers' },
  { id: 'calendar', icon: Calendar, label: 'Calendar' },
  { id: 'emergency', icon: PhoneCall, label: 'Emergency' },
];

export default function MobileNav() {
  const [activeItem, setActiveItem] = useState('home');
  const scrollRef = useRef(null);
  const navRef = useRef(null);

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
    
    // Nuclear fix for mobile fixed positioning
    const updatePosition = () => {
      if (!window.visualViewport || !navRef.current) return;
      const viewport = window.visualViewport;
      navRef.current.style.transform = `translateY(${viewport.offsetTop + viewport.height - window.innerHeight}px)`;
    };

    if (window.visualViewport) {
      window.visualViewport.addEventListener('scroll', updatePosition);
      window.visualViewport.addEventListener('resize', updatePosition);
      updatePosition();
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('scroll', updatePosition);
        window.visualViewport.removeEventListener('resize', updatePosition);
      }
    };
  }, []);

  return (
    <nav 
      ref={navRef}
      id="mobile-nav"
      className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[99999] w-[92%] max-w-md pointer-events-none transition-transform duration-75 ease-out"
    >
      <div className="glass !p-1 !rounded-full shadow-2xl shadow-black/10 border-white/20 dark:border-white/10 overflow-hidden pointer-events-auto bg-white/80 dark:bg-slate-900/80">
        <div 
          ref={scrollRef}
          className="flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth px-2 py-1"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-500 whitespace-nowrap flex-shrink-0 ${
                  isActive 
                    ? 'text-brand bg-brand/10' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-4 h-4 transition-transform duration-500 ${isActive ? 'scale-110 stroke-[2.5px]' : 'scale-100 opacity-60'}`} />
                <span className={`text-[10px] font-black uppercase tracking-wider transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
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
