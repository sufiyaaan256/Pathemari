import React from 'react';
import ShareCard from './ShareCard';

const getWeatherEmoji = (code) => {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code >= 95) return '🌩️';
  if (code >= 71) return '❄️';
  if (code >= 51) return '🌧️';
  return '☁️';
};

const WeatherShareCard = React.forwardRef(({ country, city, district, weatherData }, ref) => {
  return (
    <ShareCard ref={ref} title="Weather Pulse">
      {/* Two panels side by side, fixed 50% each */}
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
      }}>

        {/* ── Abroad Panel ── */}
        <div style={{
          width: '48%',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '24px',
          border: '1px solid rgba(255,255,255,0.1)',
          padding: '36px',
          boxSizing: 'border-box',
        }}>
          {/* Location */}
          <div style={{ fontSize: '14px', fontWeight: '700', color: '#34d399', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '6px' }}>
            Abroad
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
            <span style={{ fontSize: '32px' }}>{country.flag}</span>
            <div style={{ fontSize: '30px', fontWeight: '900', color: '#ffffff' }}>{city}</div>
          </div>

          {/* Temperature row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '52px' }}>{getWeatherEmoji(weatherData?.abroad?.weather_code)}</span>
            <div style={{ fontSize: '72px', fontWeight: '900', color: '#ffffff', letterSpacing: '-3px', fontFamily: '"Syne", sans-serif', lineHeight: '1.05', paddingBottom: '20px' }}>
              {Math.round(weatherData?.abroad?.temperature_2m || 0)}°C
            </div>
          </div>
          {/* Feels like — separate line, not overlapping */}
          <div style={{ fontSize: '20px', fontWeight: '700', color: '#34d399', marginBottom: '28px' }}>
            Feels {Math.round(weatherData?.abroad?.apparent_temperature || 0)}°C
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              { e: '💧', l: 'Humidity', v: `${weatherData?.abroad?.relative_humidity_2m}%` },
              { e: '💨', l: 'Wind', v: `${weatherData?.abroad?.wind_speed_10m} km/h` },
              { e: '🌡️', l: 'Pressure', v: `${Math.round(weatherData?.abroad?.surface_pressure || 0)} hPa` },
              { e: '☀️', l: 'UV Index', v: weatherData?.abroad?.uv_index ?? '--' },
            ].map(({ e, l, v }) => (
              <div key={l}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
                  {e} {l}
                </div>
                <div style={{ fontSize: '22px', fontWeight: '900', color: '#ffffff' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Kerala Panel ── */}
        <div style={{
          width: '48%',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '24px',
          border: '1px solid rgba(255,255,255,0.1)',
          padding: '36px',
          boxSizing: 'border-box',
        }}>
          {/* Location */}
          <div style={{ fontSize: '14px', fontWeight: '700', color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '6px' }}>
            Kerala
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
            <span style={{ fontSize: '32px' }}>🇮🇳</span>
            <div style={{ fontSize: '30px', fontWeight: '900', color: '#ffffff' }}>{district}</div>
          </div>

          {/* Temperature row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '52px' }}>{getWeatherEmoji(weatherData?.kerala?.weather_code)}</span>
            <div style={{ fontSize: '72px', fontWeight: '900', color: '#ffffff', letterSpacing: '-3px', fontFamily: '"Syne", sans-serif', lineHeight: '1.05', paddingBottom: '20px' }}>
              {Math.round(weatherData?.kerala?.temperature_2m || 0)}°C
            </div>
          </div>
          {/* Feels like — separate line */}
          <div style={{ fontSize: '20px', fontWeight: '700', color: '#6ee7b7', marginBottom: '28px' }}>
            Feels {Math.round(weatherData?.kerala?.apparent_temperature || 0)}°C
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              { e: '💧', l: 'Humidity', v: `${weatherData?.kerala?.relative_humidity_2m}%` },
              { e: '💨', l: 'Wind', v: `${weatherData?.kerala?.wind_speed_10m} km/h` },
              { e: '🌡️', l: 'Pressure', v: `${Math.round(weatherData?.kerala?.surface_pressure || 0)} hPa` },
              { e: '☀️', l: 'UV Index', v: weatherData?.kerala?.uv_index ?? '--' },
            ].map(({ e, l, v }) => (
              <div key={l}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
                  {e} {l}
                </div>
                <div style={{ fontSize: '22px', fontWeight: '900', color: '#ffffff' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </ShareCard>
  );
});

WeatherShareCard.displayName = 'WeatherShareCard';
export default WeatherShareCard;
