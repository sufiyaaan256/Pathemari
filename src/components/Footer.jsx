import { Sailboat, Heart, X, QrCode } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [showQR, setShowQR] = useState(false);

  const handleSupport = () => {
    setShowQR(true);
  };

  return (
    <footer className="container mx-auto px-4 sm:px-6 py-12 shrink-0 relative z-10">
      <div className="border-t border-brand/10 pt-10 flex flex-col md:flex-row justify-between items-center opacity-low gap-6">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
            <Sailboat className="w-4 h-4 text-brand" />
            <span className="text-xs font-black uppercase tracking-[0.3em]">Pathemari v1.0</span>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <p>© 2026 Pathemari. All Rights Reserved.</p>
            <span className="hidden md:inline opacity-30">|</span>
            <p>Created by <a href="https://sufiyansalaam.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">Sufiyan Salam</a></p>
          </div>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-6">
          <button 
            onClick={handleSupport}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand/10 text-brand border border-brand/20 hover:bg-brand/20 transition-all duration-300 font-bold text-xs uppercase tracking-widest group"
          >
            <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" />
            Support Me
          </button>
          
          <div className="flex gap-2">
            {[1,2,3,4,5].map(i => <div key={i} className={`w-1 h-1 rounded-full bg-brand opacity-${i*20}`} />)}
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div 
            className="absolute inset-0 bg-brand-dark/40 backdrop-blur-md"
            onClick={() => setShowQR(false)}
          />
          
          <div className="glass max-w-sm w-full relative z-10 overflow-hidden animate-fade-in-up">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand/20 flex items-center justify-center text-brand">
                  <Heart className="w-5 h-5" fill="currentColor" />
                </div>
                <div>
                  <h3 className="text-lg font-black leading-tight">Support Me</h3>
                  <p className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Keep Pathemari Sailing</p>
                </div>
              </div>
              <button 
                onClick={() => setShowQR(false)}
                className="p-2 rounded-full hover:bg-brand/10 text-brand transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col items-center gap-6 py-2">
              <div className="bg-white p-4 rounded-2xl shadow-xl shadow-brand/10">
                <img 
                  src="/qr-code.png" 
                  alt="UPI QR Code" 
                  className="w-48 h-48 sm:w-56 sm:h-56 object-contain"
                  onError={(e) => {
                    e.target.src = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=sufiyansalam2006@oksbi%26pn=Sufiyan%20Salam";
                  }}
                />
              </div>
              
              <div className="text-center space-y-2">
                <p className="text-xs font-bold opacity-70 leading-relaxed px-4">
                  Scan and pay with any BHIM UPI app to support this project.
                </p>
                <div className="inline-block px-4 py-2 rounded-xl bg-brand/5 border border-brand/10">
                  <span className="text-[10px] font-mono font-bold text-brand uppercase tracking-wider">sufiyansalam2006@oksbi</span>
                </div>
              </div>

              <div className="w-full flex items-center justify-center gap-4 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-500">
                <div className="h-4 w-auto">
                   <QrCode className="w-4 h-4" />
                </div>
                <span className="text-[8px] font-black uppercase tracking-widest">BHIM UPI • GPay • PhonePe</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
