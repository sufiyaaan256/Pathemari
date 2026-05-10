import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import RateCard from './components/RateCard';
import WeatherWidget from './components/WeatherWidget';
import GoldRate from './components/GoldRate';
import CalendarCard from './components/CalendarCard';
import NewsSection from './components/NewsSection';
import LiveNews from './components/LiveNews';
import RadioPlayer from './components/RadioPlayer';
import FuelPrices from './components/FuelPrices';
import EmergencyTab from './components/EmergencyTab';
import WeeklyOffers from './components/WeeklyOffers';
import DocumentsTab from './components/DocumentsTab';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';

import PWAInstallPrompt from './components/PWAInstallPrompt';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  const [location, setLocation] = useState(() => {
    let savedCountry;
    try {
      const saved = localStorage.getItem('gulfMalayali_country');
      if (saved) savedCountry = JSON.parse(saved);
    } catch (e) {
      console.error('Pravasi: Error parsing country from localStorage', e);
    }

    return {
      country: savedCountry || { id: 'uae', name: 'UAE', flag: '🇦🇪', currency: 'AED', currencyName: 'UAE Dirham', cities: ['Dubai'], timezone: 'Asia/Dubai', coords: { lat: 25.2048, lon: 55.2708 } },
      city: localStorage.getItem('gulfMalayali_city') || 'Dubai',
      district: localStorage.getItem('gulfMalayali_district') || 'Thrissur'
    };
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
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="app-container">
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className={`absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-[140px] -mr-96 -mt-96 transition-colors duration-1000 ${isDarkMode ? 'bg-brand/20' : 'bg-brand/10'}`} />
          <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[140px] -ml-96 -mb-96 transition-colors duration-1000 ${isDarkMode ? 'bg-emerald-900/20' : 'bg-brand/5'}`} />
        </div>

        <Header 
          scrolled={scrolled} 
          location={location} 
          times={times} 
          isDarkMode={isDarkMode} 
          setIsDarkMode={setIsDarkMode} 
        />
        <div className={`${scrolled ? 'h-16 sm:h-20' : 'h-20 sm:h-28'} transition-all duration-500`} />

        <main className="container mx-auto px-4 sm:px-6 pb-20 relative z-10 flex-1">
          <div className="max-w-7xl mx-auto">
            <Hero setLocation={setLocation} />

            <div id="rates" className="grid grid-cols-1 xl:grid-cols-12 gap-6 sm:gap-8 items-stretch animate-fade-in-up delay-400">
              <div className="xl:col-span-4 h-full">
                <RateCard country={location.country} />
              </div>
              <div className="xl:col-span-8 h-full">
                <WeatherWidget country={location.country} city={location.city} district={location.district} />
              </div>

  {/* Temporarily hidden for rectification */}
  {/* 
  <div className="xl:col-span-12">
    <NewsSection 
      country={location.country} 
      district={location.district} 
      isDarkMode={isDarkMode} 
    />
  </div> 
  */}

              <div className="xl:col-span-12 mt-4 sm:mt-6 animate-fade-in-up delay-500">
                <GoldRate country={location.country} />
              </div>

              <div className="xl:col-span-12 mt-4 sm:mt-6 animate-fade-in-up delay-500">
                <FuelPrices country={location.country} />
              </div>

              <div id="news" className="xl:col-span-12 mt-4">
                <LiveNews />
              </div>

              <div id="radio" className="xl:col-span-12 mt-4 sm:mt-6 animate-fade-in-up delay-[550ms]">
                <RadioPlayer country={location.country} />
              </div>

              <div id="offers" className="xl:col-span-12 mt-4 sm:mt-6 animate-fade-in-up delay-[600ms]">
                <WeeklyOffers country={location.country} />
              </div>

              <div id="calendar" className="xl:col-span-12 mt-4 sm:mt-6 animate-fade-in-up delay-700">
                <CalendarCard country={location.country} />
              </div>

              <div id="documents" className="xl:col-span-12 mt-4 sm:mt-6 animate-fade-in-up">
                <DocumentsTab country={location.country} />
              </div>

              <div id="emergency" className="xl:col-span-12 mt-4 sm:mt-6 animate-fade-in-up">
                <EmergencyTab country={location.country} />
              </div>
            </div>
          </div>
        </main>

        <div className="relative z-[2000]">
          <Footer />
        </div>
      </div>
      <MobileNav />
      <PWAInstallPrompt />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default App;
