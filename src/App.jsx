import React, { useState, useEffect } from 'react';
import LocationPicker from './components/LocationPicker';
import RateCard from './components/RateCard';
import WeatherWidget from './components/WeatherWidget';
import NewsSection from './components/NewsSection';
import { Leaf, Sun, Moon } from 'lucide-react';

function App() {
  const [location, setLocation] = useState({
    country: JSON.parse(localStorage.getItem('gulfMalayali_country')) || { id: 'uae', name: 'UAE', flag: '🇦🇪', currency: 'AED', currencyName: 'UAE Dirham', cities: ['Dubai'], timezone: 'Asia/Dubai', coords: { lat: 25.2048, lon: 55.2708 } },
    district: localStorage.getItem('gulfMalayali_district') || 'Thrissur'
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('pravasi_dark') === 'true';
  });

  const [times, setTimes] = useState({ abroad: '', kerala: '' });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    localStorage.setItem('pravasi_dark', isDarkMode.toString());
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
      const abroadTime = new Intl.DateTimeFormat('en-GB', { ...formatOptions, timeZone: location.country.timezone }).format(now);
      const keralaTime = new Intl.DateTimeFormat('en-GB', { ...formatOptions, timeZone: 'Asia/Kolkata' }).format(now);
      setTimes({ abroad: abroadTime, kerala: keralaTime });
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [location.country.timezone]);

  return (
    <div className={`app-container ${isDarkMode ? 'dark' : ''}`}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-[140px] -mr-96 -mt-96 transition-colors duration-1000 ${isDarkMode ? 'bg-brand/20' : 'bg-brand/10'}`} />
        <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[140px] -ml-96 -mb-96 transition-colors duration-1000 ${isDarkMode ? 'bg-emerald-900/20' : 'bg-brand/5'}`} />
      </div>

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

      <main className="container mx-auto px-4 sm:px-6 pt-32 sm:pt-44 pb-20 relative z-10 flex-1">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 sm:mb-20">
            <div className="mb-8 sm:mb-12">
              <h2 className="text-[clamp(1.5rem,8.5vw,6rem)] font-black mb-4 leading-[1.1] tracking-tight animate-fade-in-up delay-200">
                <span className="whitespace-nowrap tracking-tighter inline-block">Swagatham,</span> <br className="sm:hidden" /> <span className="text-brand">Pravasi!</span>
              </h2>
              <p className="opacity-low font-bold text-[clamp(0.875rem,3.5vw,1.875rem)] tracking-tight max-w-4xl leading-relaxed animate-fade-in-up delay-300">
                Your essential daily pulse, bridging the distance from <span className="text-brand underline decoration-brand/20 underline-offset-8">global horizons</span> to the heart of <span className="text-brand underline decoration-brand/20 underline-offset-8">God's Own Country.</span>
              </p>
            </div>
            <div className="relative z-[400] animate-fade-in-up delay-400">
              <LocationPicker onLocationChange={setLocation} />
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 sm:gap-8 items-stretch animate-fade-in-up delay-400">
            <div className="xl:col-span-4 h-full">
              <RateCard country={location.country} />
            </div>
            <div className="xl:col-span-8 h-full">
              <WeatherWidget country={location.country} district={location.district} />
            </div>
            <div className="xl:col-span-12">
              <NewsSection />
            </div>
          </div>
        </div>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 py-12 shrink-0 relative z-10">
        <div className="border-t border-brand/10 pt-10 flex flex-col md:flex-row justify-between items-center opacity-low gap-6">
          <div className="flex items-center gap-3">
            <Leaf className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest italic tracking-[0.3em]">Pravasi v2.1 Ultimate</span>
          </div>
          <div className="flex gap-4">
            {[1,2,3,4].map(i => <div key={i} className={`w-1.5 h-1.5 rounded-full bg-brand opacity-${i*20}`} />)}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
