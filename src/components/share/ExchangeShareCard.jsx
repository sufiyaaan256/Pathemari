import React from 'react';
import ShareCard from './ShareCard';

const ExchangeShareCard = React.forwardRef(({ country, rate, change }, ref) => {
  const isPositive = (change ?? 0) >= 0;

  return (
    <ShareCard ref={ref} title="Exchange Rate">
      {/*
        Use a flex column with explicit gap so nothing ever overlaps.
        All text has explicit lineHeight:1 to prevent browser default spacing.
      */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
      }}>

        {/* — Currency pair — */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <span style={{ fontSize: '60px', lineHeight: 1, flexShrink: 0 }}>{country.flag}</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{
              fontSize: '20px', fontWeight: '700', lineHeight: 1,
              color: 'rgba(255,255,255,0.5)',
              textTransform: 'uppercase', letterSpacing: '3px',
            }}>
              1 {country.currency} equals
            </div>
            <div style={{
              fontSize: '28px', fontWeight: '900', lineHeight: 1,
              color: '#ffffff',
            }}>
              {country.currencyName}
            </div>
          </div>
        </div>

        {/* — Rate + label — */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{
            fontFamily: '"Syne", "DM Sans", sans-serif',
            fontSize: '80px',
            fontWeight: '900',
            color: '#ffffff',
            lineHeight: '1.05',
            letterSpacing: '-2px',
            paddingBottom: '28px',
          }}>
            {rate}
          </div>
          <div style={{
            fontSize: '28px',
            fontWeight: '900',
            color: '#34d399',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}>
            Indian Rupee (INR)
          </div>
        </div>

        {/* — Change — */}
        <div style={{
          fontSize: '24px',
          fontWeight: '700',
          color: isPositive ? '#34d399' : '#f87171',
        }}>
          {isPositive ? '▲' : '▼'} {Math.abs(change ?? 0).toFixed(2)}
          <span style={{ color: 'rgba(255,255,255,0.4)', marginLeft: '14px', fontSize: '20px', textTransform: 'uppercase', letterSpacing: '2px' }}>Today</span>
        </div>

        {/* — Disclaimer — */}
        <div style={{
          fontSize: '15px', fontWeight: '600', lineHeight: 1,
          color: 'rgba(255,255,255,0.25)',
          textTransform: 'uppercase', letterSpacing: '1px',
        }}>
          * Mid-market rate. Retail rates may vary.
        </div>

      </div>
    </ShareCard>
  );
});

ExchangeShareCard.displayName = 'ExchangeShareCard';
export default ExchangeShareCard;
