import React from 'react';
import ShareCard from './ShareCard';

const GoldShareCard = React.forwardRef(({ country, goldRates }, ref) => {
  const pavanGrams = 8;

  const RateRow = ({ label, value }) => (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 0',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
    }}>
      <div style={{ fontSize: '20px', fontWeight: '700', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '2px' }}>
        {label}
      </div>
      <div style={{
        fontFamily: '"Syne", "DM Sans", sans-serif',
        fontSize: '34px',
        fontWeight: '900',
        color: '#ffffff',
        letterSpacing: '-1px',
      }}>
        {value}
      </div>
    </div>
  );

  return (
    <ShareCard ref={ref} title="Gold Pulse">
      <div style={{ display: 'flex', gap: '40px', height: '100%' }}>
        {/* Left — Abroad */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
            <span style={{ fontSize: '40px' }}>{country.flag}</span>
            <div>
              <div style={{ fontSize: '22px', fontWeight: '900', color: '#34d399', textTransform: 'uppercase', letterSpacing: '2px' }}>
                {country.name}
              </div>
              <div style={{ fontSize: '16px', color: 'rgba(255,255,255,0.4)', fontWeight: '600', marginTop: '2px' }}>
                {country.currency} per gram
              </div>
            </div>
          </div>
          <RateRow label="24K" value={`${country.currency} ${goldRates?.abroad?.gold24}`} />
          <RateRow label="22K" value={`${country.currency} ${goldRates?.abroad?.gold22}`} />
          <RateRow label="18K" value={`${country.currency} ${goldRates?.abroad?.gold18}`} />
        </div>

        {/* Divider */}
        <div style={{ width: '1px', background: 'rgba(52,211,153,0.2)', flexShrink: 0 }} />

        {/* Right — Kerala */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
            <span style={{ fontSize: '40px' }}>🇮🇳</span>
            <div>
              <div style={{ fontSize: '22px', fontWeight: '900', color: '#34d399', textTransform: 'uppercase', letterSpacing: '2px' }}>
                Kerala
              </div>
              <div style={{ fontSize: '16px', color: 'rgba(255,255,255,0.4)', fontWeight: '600', marginTop: '2px' }}>
                ₹ per gram
              </div>
            </div>
          </div>
          <RateRow label="24K" value={`₹${goldRates?.kerala?.gold24}`} />
          <RateRow label="22K" value={`₹${goldRates?.kerala?.gold22}`} />
          <RateRow label="18K" value={`₹${goldRates?.kerala?.gold18}`} />
        </div>
      </div>

      <div style={{
        marginTop: '36px',
        fontSize: '16px',
        color: 'rgba(255,255,255,0.25)',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '1px',
      }}>
        * Indicative retail prices. Actual prices may vary.
      </div>
    </ShareCard>
  );
});

GoldShareCard.displayName = 'GoldShareCard';
export default GoldShareCard;
