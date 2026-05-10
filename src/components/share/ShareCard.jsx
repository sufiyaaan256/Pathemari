import React from 'react';

// Base card: 1080x1080px, rendered off-screen for html2canvas
const ShareCard = React.forwardRef(({ children, title }, ref) => {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <div
      ref={ref}
      style={{
        position: 'absolute',
        left: '-99999px',
        top: 0,
        width: '1080px',
        height: '1080px',
        background: 'linear-gradient(135deg, #0a3d2e 0%, #0d4a37 40%, #064e3b 100%)',
        color: '#ffffff',
        padding: '72px',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: '"DM Sans", "Inter", sans-serif',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Decorative circles */}
      <div style={{
        position: 'absolute', top: '-120px', right: '-120px',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'rgba(16,185,129,0.08)', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-80px', left: '-80px',
        width: '320px', height: '320px', borderRadius: '50%',
        background: 'rgba(16,185,129,0.05)', pointerEvents: 'none'
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '48px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <img
            src="/icons/icon-512.png"
            alt="Pathemari"
            style={{ width: '72px', height: '72px', borderRadius: '18px' }}
          />
          <div>
            <div style={{
              fontFamily: '"Syne", "DM Sans", sans-serif',
              fontSize: '36px',
              fontWeight: '900',
              letterSpacing: '-1px',
              textTransform: 'uppercase',
              color: '#ffffff',
              lineHeight: 1,
            }}>Pathemari</div>
            <div style={{
              fontSize: '16px',
              fontWeight: '700',
              color: '#34d399',
              textTransform: 'uppercase',
              letterSpacing: '3px',
              marginTop: '4px',
            }}>{title}</div>
          </div>
        </div>

      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 0 }}>
        {children}
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTop: '1px solid rgba(52,211,153,0.2)',
        paddingTop: '28px',
        marginTop: '28px',
        flexShrink: 0,
      }}>
        <div>
          <div style={{ fontSize: '20px', fontWeight: '700', color: 'rgba(255,255,255,0.9)', letterSpacing: '1px' }}>{dateStr}</div>
          <div style={{ fontSize: '16px', fontWeight: '500', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>{timeStr}</div>
        </div>
        <div style={{ fontSize: '22px', fontWeight: '900', color: '#34d399', letterSpacing: '0.5px' }}>
          pathemari.vercel.app
        </div>
      </div>
    </div>
  );
});

ShareCard.displayName = 'ShareCard';
export default ShareCard;
