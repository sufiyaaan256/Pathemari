import React, { useState, useEffect } from 'react';
import LocationPicker from './components/LocationPicker';
import RateCard from './components/RateCard';
import WeatherWidget from './components/WeatherWidget';
import NewsSection from './components/NewsSection';
import { Leaf, Sun, Moon } from 'lucide-react';

function App() {
  const [location, setLocation] = useState({
    country: JSON.parse(localStorage.getItem('gulfMalayali_country')) || { id: 'uae', name: 'UAE', flag: '🇦🇪', currency: 'AED', cities: ['Dubai'], timezone: 'Asia/Dubai', coords: { lat: 25.2048, lon: 55.2708 } },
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
          ? 'py-3 bg-white/20 dark:bg-emerald-950/30 backdrop-blur-3xl shadow-xl shadow-brand/5 border-b border-brand/5' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-brand p-2 rounded-xl shadow-lg shadow-brand/20">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black leading-none tracking-tight">Pravasi</h1>
              <p className="text-[10px] font-black text-brand uppercase tracking-[0.2em] mt-1">Dashboard</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex flex-col items-end">
                <span className="text-muted tracking-[0.3em] font-black">{location.country.name}</span>
                <span className="text-sm font-black tabular-nums">{times.abroad}</span>
              </div>
              <div className="w-px h-8 bg-brand/10" />
              <div className="flex flex-col items-start">
                <span className="text-muted tracking-[0.3em] font-black">Kerala</span>
                <span className="text-sm font-black tabular-nums">{times.kerala}</span>
              </div>
            </div>

            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 bg-brand/5 dark:bg-emerald-900/40 border border-brand/10 rounded-2xl shadow-sm text-brand transition-all active:scale-90"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 pt-44 pb-20 relative z-10 flex-1">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="mb-12">
              <h2 className="text-5xl md:text-8xl font-black mb-4 leading-tight tracking-tighter">
                Swagatham, <span className="text-brand">Pravasi!</span>
              </h2>
              <p className="opacity-low font-bold text-xl md:text-3xl tracking-tight max-w-4xl leading-relaxed">
                Your essential daily pulse, bridging the distance from <span className="text-brand underline decoration-brand/20 underline-offset-8">global horizons</span> to the heart of <span className="text-brand underline decoration-brand/20 underline-offset-8">God's Own Country.</span>
              </p>
            </div>
            <LocationPicker onLocationChange={setLocation} />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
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

      <footer className="container mx-auto px-6 py-12 shrink-0 relative z-10">
        <div className="border-t border-brand/10 pt-10 flex flex-col md:flex-row justify-between items-center opacity-low">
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
