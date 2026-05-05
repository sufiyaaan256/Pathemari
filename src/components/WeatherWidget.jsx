import React, { useState, useEffect, useCallback } from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets, Eye, SunDim, RefreshCw, Loader2, CloudLightning, Waves } from 'lucide-react';
import { DISTRICT_COORDS, COUNTRIES } from '../constants';

export default function WeatherWidget({ country, district }) {
  const [weather, setWeather] = useState({ abroad: null, kerala: null, loading: true });
  const [refreshing, setRefreshing] = useState(false);

  const fetchWeather = async (lat, lon) => {
    if (lat === undefined || lon === undefined) return null;
    try {
      // Added &timezone=auto and &current_weather=true for better accuracy
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,surface_pressure,visibility,uv_index,cloud_cover&hourly=precipitation_probability&timezone=auto`);
      const data = await response.json();
      return { ...data.current, rain_prob: data.hourly?.precipitation_probability?.[0] ?? 0 };
    } catch (err) { return null; }
  };

  const getAllWeather = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setWeather(prev => ({ ...prev, loading: true }));
    const activeCountry = country?.coords ? country : (COUNTRIES.find(c => c.id === country.id) || COUNTRIES[1]);
    const keralaCoords = DISTRICT_COORDS[district] || DISTRICT_COORDS['Thrissur'];
    const [abroadData, keralaData] = await Promise.all([
      fetchWeather(activeCountry.coords?.lat, activeCountry.coords?.lon),
      fetchWeather(keralaCoords?.lat, keralaCoords?.lon)
    ]);
    setWeather({ abroad: abroadData, kerala: keralaData, loading: false });
    setRefreshing(false);
  }, [country, district]);

  useEffect(() => {
    getAllWeather();
    const interval = setInterval(() => getAllWeather(true), 600000);
    return () => clearInterval(interval);
  }, [getAllWeather]);

  const getWeatherIcon = (code) => {
    if (code === 0) return <Sun className="w-10 h-10 text-amber-500 animate-spin-slow" />;
    if (code <= 3) return <Cloud className="w-10 h-10 text-emerald-400" />;
    if (code >= 95) return <CloudLightning className="w-10 h-10 text-purple-500" />;
    return <CloudRain className="w-10 h-10 text-blue-400" />;
  };

  const WeatherCard = ({ title, location, data, isKerala }) => (
    <div className="flex-1 glass flex flex-col min-w-0 h-full overflow-hidden">
      <div className="flex justify-between items-start mb-8 min-w-0 gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-2 h-2 rounded-full ${isKerala ? 'bg-emerald-500' : 'bg-brand'}`} />
            <p className="text-muted truncate">{title}</p>
          </div>
          <h4 className="text-location">{location}</h4>
        </div>
        {/* Fixed background of emoji box for light mode */}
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
              <p className="text-muted truncate">Humidity</p>
              <p className="text-xs font-black truncate">{data ? data.relative_humidity_2m : '--'}%</p>
            </div>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <Wind className="w-4 h-4 text-emerald-500 shrink-0" />
            <div className="min-w-0">
              <p className="text-muted truncate">Wind</p>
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
              <p className="text-muted truncate">Pressure</p>
              <p className="text-xs font-black truncate">{data ? Math.round(data.surface_pressure) : '--'} hPa</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-6 h-full min-w-0">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
          Weather Pulse
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse delay-75" />
          </div>
        </h3>
        <button 
          onClick={() => getAllWeather(true)}
          disabled={refreshing || weather.loading}
          className="p-2 hover:bg-brand/10 rounded-full transition-all text-brand disabled:opacity-50"
        >
          {refreshing ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
        </button>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-w-0">
        <WeatherCard title="Your Residence" location={country.cities[0]} data={weather.abroad} isKerala={false} />
        <WeatherCard title="Kerala Home" location={district} data={weather.kerala} isKerala={true} />
      </div>
    </div>
  );
}
