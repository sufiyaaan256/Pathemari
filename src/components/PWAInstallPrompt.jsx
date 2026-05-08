import { useState, useEffect } from 'react';
import { Sailboat, X, Share, PlusSquare, WifiOff } from 'lucide-react';

export default function PWAInstallPrompt() {
  const [installEvent, setInstallEvent] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    // Check if already installed
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    if (isStandalone) return;

    // Detect iOS
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    setIsIOS(ios && isSafari);

    // Visit counter logic
    const visits = parseInt(localStorage.getItem('pathemari_visits') || '0');
    localStorage.setItem('pathemari_visits', (visits + 1).toString());

    // Dismissal check
    const isDismissed = localStorage.getItem('pathemari_install_dismissed') === 'true';

    // Only show if not dismissed and at least 1st visit
    if (!isDismissed && visits >= 0) {
      console.log('PWA: Conditions met, waiting for event...');
      const handleBeforeInstall = (e) => {
        e.preventDefault();
        setInstallEvent(e);
        setShowPrompt(true);
      };
      window.addEventListener('beforeinstallprompt', handleBeforeInstall);
      
      // If iOS Safari
      if (ios && isSafari) {
        setShowPrompt(true);
      }

      return () => {
        window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      };
    } else {
      console.log('PWA: Prompt suppressed', { isDismissed, visits, isStandalone });
    }

    // Connectivity monitoring
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstall = async () => {
    if (!installEvent) return;
    installEvent.prompt();
    const { outcome } = await installEvent.userChoice;
    if (outcome === 'accepted') {
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    localStorage.setItem('pathemari_install_dismissed', 'true');
    setShowPrompt(false);
  };

  if (isOffline) {
    return (
      <div className="fixed top-0 left-0 right-0 z-[600] bg-amber-500 text-white py-1.5 px-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 animate-slide-down">
        <WifiOff className="w-3.5 h-3.5" />
        You're offline — showing cached data
      </div>
    );
  }

  if (!showPrompt) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[1000000] p-4 sm:p-6 pb-24 sm:pb-8 animate-fade-in-up">
      <div className="max-w-md mx-auto bg-white/98 dark:bg-slate-900/98 backdrop-blur-3xl shadow-[0_-20px_80px_rgba(0,0,0,0.5)] border border-brand/20 p-8 relative overflow-hidden rounded-[3rem]">
        {/* Subtle background glow - kept minimal for readability */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand/15 blur-[60px] rounded-full" />
        
        <div className="flex items-start justify-between mb-8 relative">
          <div className="bg-gradient-to-br from-brand to-emerald-600 p-4 rounded-2xl shadow-xl shadow-brand/30">
            <Sailboat className="w-8 h-8 text-white" />
          </div>
          <button 
            onClick={() => setShowPrompt(false)}
            className="p-2 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 rounded-full transition-all active:scale-90"
          >
            <X className="w-5 h-5 text-slate-500 dark:text-slate-300" />
          </button>
        </div>

        <div className="space-y-3 mb-10 relative">
          <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
            Add Pathemari to your home screen
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 font-bold leading-relaxed">
            Get instant access to rates, gold prices and more — right from your home screen.
          </p>
        </div>

        {isIOS ? (
          <div className="bg-brand/5 dark:bg-white/5 rounded-[2rem] p-6 border border-brand/10 dark:border-white/10 space-y-5 mb-8 relative">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 flex items-center justify-center bg-white dark:bg-emerald-900 rounded-2xl shadow-md border border-brand/10">
                <Share className="w-6 h-6 text-brand" />
              </div>
              <p className="text-sm font-black text-slate-800 dark:text-slate-100">
                1. Tap the Share button below
              </p>
            </div>
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 flex items-center justify-center bg-white dark:bg-emerald-900 rounded-2xl shadow-md border border-brand/10">
                <PlusSquare className="w-6 h-6 text-brand" />
              </div>
              <p className="text-sm font-black text-slate-800 dark:text-slate-100">
                2. Then tap 'Add to Home Screen'
              </p>
            </div>
            
            {/* Instruction Arrow */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-30">
              <div className="w-px h-6 bg-brand mx-auto" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 relative">
            <button 
              onClick={handleInstall}
              className="w-full bg-brand hover:bg-brand-accent text-white py-5 rounded-[1.5rem] font-black text-base transition-all shadow-xl shadow-brand/20 active:scale-95 flex items-center justify-center gap-3"
            >
              Install Pathemari App
            </button>
          </div>
        )}

        <div className="flex flex-col gap-2 mt-4 relative">
          <button 
            onClick={() => setShowPrompt(false)}
            className="w-full py-4 text-slate-500 dark:text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] hover:text-brand dark:hover:text-brand transition-colors"
          >
            Maybe later
          </button>
          
          <button 
            onClick={handleDismiss}
            className="w-full py-2 text-slate-400 dark:text-slate-500 font-black text-[9px] uppercase tracking-[0.2em] hover:text-red-500 transition-colors opacity-50 hover:opacity-100"
          >
            Don't show again
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-white/10 flex items-center justify-center gap-3">
          <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 dark:text-slate-400">
            Secure Offline Access
          </p>
        </div>
      </div>
    </div>
  );
}
