import { useState, useEffect, useCallback, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Cloud, Sun, CloudRain, Wind, Droplets, SunDim, RefreshCw, Loader2, CloudLightning, Waves, Share2 } from 'lucide-react';
import { DISTRICT_COORDS } from '../constants';
import { useShare } from '../hooks/useShare';
import WeatherShareCard from './share/WeatherShareCard';
import ShareModal from './share/ShareModal';

const getWeatherIcon = (code) => {
  if (code === 0) return <Sun className="w-10 h-10 text-amber-500 animate-spin-slow" />;
  if (code <= 3) return <Cloud className="w-10 h-10 text-emerald-400" />;
  if (code >= 95) return <CloudLightning className="w-10 h-10 text-purple-500" />;
  return <CloudRain className="w-10 h-10 text-blue-400" />;
};

const WeatherCard = ({ title, location, data, isKerala, t }) => (
  <div className="flex-1 glass flex flex-col min-w-0 h-full overflow-hidden">
    <div className="flex justify-between items-start mb-8 min-w-0 gap-4">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-2 h-2 rounded-full ${isKerala ? 'bg-emerald-500' : 'bg-brand'}`} />
          <p className="text-muted truncate">{title}</p>
        </div>
        <h4 className="text-location">{location}</h4>
      </div>
      <div className="p-4 bg-brand/10 rounded-2xl shrink-0 flex items-center justify-center border border-brand/5">
        {getWeatherIcon(data?.weather_code)}
      </div>
    </div>

    <div className="flex-1 flex flex-col justify-between gap-6">
      <div className="flex items-baseline gap-2">
        <span className="text-5xl md:text-7xl font-black tracking-tighter">
          {data ? Math.round(data.temperature_2m) : '--'}°
        </span>
        <div className="flex flex-col">
          <span className="text-xl font-bold opacity-30 leading-none">C</span>
          <span className="text-[10px] font-black text-brand uppercase mt-1">Feels {data ? Math.round(data.apparent_temperature) : '--'}°</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-y-6 gap-x-4 pt-8 border-t border-brand/10">
        <div className="flex items-center gap-3 min-w-0">
          <Droplets className="w-4 h-4 text-blue-400 shrink-0" />
          <div className="min-w-0">
            <p className="text-muted truncate">{t('weather.humidity')}</p>
            <p className="text-xs font-black truncate">{data ? data.relative_humidity_2m : '--'}%</p>
          </div>
        </div>
        <div className="flex items-center gap-3 min-w-0">
          <Wind className="w-4 h-4 text-emerald-500 shrink-0" />
          <div className="min-w-0">
            <p className="text-muted truncate">{t('weather.wind')}</p>
            <p className="text-xs font-black truncate">{data ? data.wind_speed_10m : '--'} km/h</p>
          </div>
        </div>
        <div className="flex items-center gap-3 min-w-0">
          <SunDim className="w-4 h-4 text-amber-500 shrink-0" />
          <div className="min-w-0">
            <p className="text-muted truncate">UV Index</p>
            <p className="text-xs font-black truncate">{data ? data.uv_index : '--'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 min-w-0">
          <Waves className="w-4 h-4 text-blue-300 shrink-0" />
          <div className="min-w-0">
            <p className="text-muted truncate">{t('weather.pressure')}</p>
            <p className="text-xs font-black truncate">{data ? Math.round(data.surface_pressure) : '--'} hPa</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default function WeatherWidget({ country, city, district }) {
  const { t } = useLanguage();
  const [weather, setWeather] = useState({ abroad: null, kerala: null, loading: true });
  const [refreshing, setRefreshing] = useState(false);
  
  const shareRef = useRef(null);
  const { 
    handleShare, 
    isSharing, 
    showModal, 
    setShowModal, 
    shareImage,
    performNativeShare,
    downloadImage 
  } = useShare();

  const fetchWeather = useCallback(async (lat, lon) => {
    if (lat === undefined || lon === undefined) return null;
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,surface_pressure,visibility,uv_index,cloud_cover&hourly=precipitation_probability&timezone=auto`);
      const data = await response.json();
      return { ...data.current, rain_prob: data.hourly?.precipitation_probability?.[0] ?? 0 };
    } catch { return null; }
  }, []);

  const getCityCoords = useCallback(async (cityName) => {
    try {
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`);
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        return { lat: data.results[0].latitude, lon: data.results[0].longitude };
      }
      return null;
    } catch { return null; }
  }, []);

  const getAllWeather = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else {
      await Promise.resolve();
      setWeather(prev => ({ ...prev, loading: true }));
    }
    
    const keralaCoords = DISTRICT_COORDS[district] || DISTRICT_COORDS['Thrissur'];
    
    // Resolve abroad coords
    let abroadCoords = country.coords; // Default to country center
    const cityCoords = await getCityCoords(city, country.name);
    if (cityCoords) abroadCoords = cityCoords;

    const [abroadData, keralaData] = await Promise.all([
      fetchWeather(abroadCoords?.lat, abroadCoords?.lon),
      fetchWeather(keralaCoords?.lat, keralaCoords?.lon)
    ]);
    setWeather({ abroad: abroadData, kerala: keralaData, loading: false });
    setRefreshing(false);
  }, [country, city, district, fetchWeather, getCityCoords]);

  useEffect(() => {
    let mounted = true;
    const initialFetch = async () => {
      if (mounted) await getAllWeather();
    };
    initialFetch();
    
    const interval = setInterval(() => {
      if (mounted) getAllWeather(true);
    }, 600000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [getAllWeather]);

  return (
    <div className="flex flex-col gap-6 h-full min-w-0">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-3 text-slate-500 dark:text-slate-400">
          {t('weather.title')}
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse delay-75" />
          </div>
        </h3>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handleShare(shareRef, `pathemari-weather-${city.toLowerCase()}`, `Live weather of ${country.name} and ${district}, Kerala.\n\nFor more live updates, exchange rates, and gold rates check out pathemari on https://pathemari.vercel.app`)}
            disabled={isSharing || refreshing || weather.loading}
            className="p-2 hover:bg-brand/10 rounded-full transition-all text-brand disabled:opacity-50"
            title="Share Weather Pulse"
          >
            {isSharing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Share2 className="w-5 h-5" />}
          </button>
          <button 
            onClick={() => getAllWeather(true)}
            disabled={refreshing || weather.loading}
            className="p-2 hover:bg-brand/10 rounded-full transition-all text-brand disabled:opacity-50"
            title="Refresh Weather"
          >
            {refreshing ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-w-0">
        <WeatherCard 
          title={country.name} 
          location={city} 
          data={weather.abroad} 
          isKerala={false} 
          t={t}
        />
        <div className="w-px bg-brand/5 dark:bg-brand/10 mx-2 block" />
        <WeatherCard 
          title="Kerala" 
          location={district} 
          data={weather.kerala} 
          isKerala={true} 
          t={t}
        />
      </div>

      {/* Hidden Share Card */}
      {!weather.loading && weather.abroad && weather.kerala && (
        <WeatherShareCard 
          ref={shareRef}
          country={country}
          city={city}
          district={district}
          weatherData={{
            abroad: weather.abroad,
            kerala: weather.kerala
          }}
        />
      )}

      {/* Share Modal */}
      {showModal && (
        <ShareModal 
          imageUrl={shareImage}
          onClose={() => setShowModal(false)}
          onShare={() => {
            performNativeShare();
            setShowModal(false);
          }}
          onDownload={() => {
            downloadImage();
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
}
