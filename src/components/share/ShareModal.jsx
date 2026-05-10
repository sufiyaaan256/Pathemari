import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, Share2 } from 'lucide-react';

export default function ShareModal({ imageUrl, onClose, onShare, onDownload }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const appRoot = document.getElementById('root');
    if (appRoot) appRoot.style.filter = 'blur(8px)';
    return () => {
      document.body.style.overflow = '';
      if (appRoot) appRoot.style.filter = '';
    };
  }, []);

  const modal = (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(4,30,20,0.8)',
        backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
        padding: '16px', boxSizing: 'border-box',
      }}
    >
      {/* ─── Mobile layout (< 640px): stacked card ─── */}
      <div
        className="share-modal-inner"
        onClick={e => e.stopPropagation()}
        style={{
          background: '#0d2b1f',
          border: '1px solid rgba(52,211,153,0.2)',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
          width: '100%',
          maxWidth: '400px',   /* mobile: single column, max 400px wide */
          boxSizing: 'border-box',
        }}
      >
        {/* Preview image — always square, never cropped */}
        <div style={{ padding: '16px 16px 0 16px' }}>
          <div style={{
            width: '100%',
            aspectRatio: '1 / 1',
            borderRadius: '12px',
            overflow: 'hidden',
            background: '#0a3d2e',
            border: '1px solid rgba(52,211,153,0.15)',
          }}>
            {imageUrl
              ? <img src={imageUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
              : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399', fontSize: '13px', fontWeight: '700' }}>Generating…</div>
            }
          </div>
        </div>

        {/* Actions */}
        <div style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '900', color: '#fff', lineHeight: 1 }}>Share with friends &amp; family</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px', fontWeight: '600' }}>via Pathemari App</div>
            </div>
            <button onClick={onClose} style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', flexShrink: 0 }}>
              <X size={15} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={onShare} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '13px 12px', borderRadius: '12px', background: 'linear-gradient(135deg,#059669,#10b981)', border: 'none', cursor: 'pointer', color: '#fff', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: 1, boxShadow: '0 6px 18px rgba(16,185,129,0.3)' }}>
              <Share2 size={15} /> Share Now
            </button>
            <button onClick={onDownload} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '13px 12px', borderRadius: '12px', background: 'rgba(52,211,153,0.1)', border: '1.5px solid rgba(52,211,153,0.3)', cursor: 'pointer', color: '#34d399', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: 1 }}>
              <Download size={15} /> Save
            </button>
          </div>
        </div>
      </div>

      {/* Desktop override: side-by-side */}
      <style>{`
        @media (min-width: 640px) {
          .share-modal-inner {
            display: flex !important;
            flex-direction: row !important;
            max-width: 760px !important;
            width: 100% !important;
          }
          /* Image column */
          .share-modal-inner > div:nth-child(1) {
            flex: 1 1 auto !important;
            padding: 20px !important;
            display: flex !important;
            align-items: center !important;
          }
          /* Actions column */
          .share-modal-inner > div:nth-child(2) {
            width: 220px !important;
            flex-shrink: 0 !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            padding: 28px 20px !important;
            border-left: 1px solid rgba(52,211,153,0.12) !important;
          }
          .share-modal-inner > div:nth-child(2) > div:first-child {
            margin-bottom: 18px !important;
          }
        }
      `}</style>
    </div>
  );

  return createPortal(modal, document.body);
}
