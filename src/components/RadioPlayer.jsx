import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Radio as RadioIcon, Volume2, Loader2, Music2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const RADIO_STATIONS = {
  common: [
    { id: 'akashavani', name: 'Akashavani Kerala', frequency: 'Digital', url: 'https://air.pc.cdn.bitgravity.com/air/live/pbaudio044/playlist.m3u8' }, 
    { id: 'digitalmalayali', name: 'Digital Malayali', frequency: 'Web Radio', url: 'https://radio.digitalmalayali.in/listen/stream/radio.mp3' },
    { id: 'yesudas', name: 'KJ Yesudas Hits', frequency: '24/7', url: 'https://stream.zeno.fm/9x1sw687nf9uv' },
    { id: 'mgsreekumar', name: 'MG Sreekumar Hits', frequency: '24/7', url: 'https://stream.zeno.fm/5vva7u4ts0quv' },
    { id: 'kschithra', name: 'KS Chithra Hits', frequency: '24/7', url: 'https://stream.zeno.fm/dubvcz3rkrhvv' },
    { id: 'oldmalayalam', name: 'Old Malayalam Hits', frequency: '24/7', url: 'https://stream.zeno.fm/gm3g9amzm0hvv' },
    { id: 'oldhindi', name: 'Old Hindi Hits', frequency: '24/7', url: 'https://stream-143.zeno.fm/fdgs82xkzhhvv' }
  ],
  uae: [
    { id: 'uae_live', name: 'Gulf Malayalam Radio', frequency: 'Digital', url: 'https://stream.zeno.fm/g8cx7tggb3quv' }
  ],
  qatar: [
    { id: 'qatar986', name: 'Gulf Malayalam Radio', frequency: 'Digital', url: 'https://stream.zeno.fm/512rbf1e3qzuv' }
  ],
  saudi: [
    { id: 'saudi_music', name: 'Gulf Malayalam Radio', frequency: 'Digital', url: 'https://stream.zeno.fm/g8cx7tggb3quv' }
  ],
  bahrain: [
    { id: 'bahrain_live', name: 'Gulf Malayalam Radio', frequency: 'Digital', url: 'https://stream.zeno.fm/512rbf1e3qzuv' }
  ],
  kuwait: [
    { id: 'kuwait_hits', name: 'Gulf Malayalam Radio', frequency: 'Digital', url: 'https://stream.zeno.fm/g8cx7tggb3quv' }
  ],
  oman: [
    { id: 'oman_radio', name: 'Gulf Malayalam Radio', frequency: 'Digital', url: 'https://stream.zeno.fm/512rbf1e3qzuv' }
  ]
};

export default function RadioPlayer({ country }) {
  const { t } = useLanguage();
  const audioRef = useRef(null);
  const hlsRef = useRef(null);
  
  const countryId = country.id.toLowerCase();
  const countryStations = RADIO_STATIONS[countryId] || [];
  
  const commonStations = RADIO_STATIONS.common;
  const yesudasIndex = commonStations.findIndex(s => s.id === 'yesudas');
  
  const availableStations = [
    ...commonStations.slice(0, yesudasIndex),
    ...countryStations,
    ...commonStations.slice(yesudasIndex)
  ];

  const [activeStation, setActiveStation] = useState(availableStations[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Dynamically load hls.js for m3u8 streams
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, []);

  useEffect(() => {
    const reset = async () => {
      await Promise.resolve();
      setActiveStation(RADIO_STATIONS.common[0]);
      setIsPlaying(false);
    };
    reset();
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [countryId]);

  const loadAndPlayStream = (url) => {
    setIsLoading(true);
    setHasError(false);

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const audio = audioRef.current;
    
    // Check if it's an m3u8 stream and HLS is supported
    if (url.includes('.m3u8') && window.Hls && window.Hls.isSupported()) {
      const hls = new window.Hls();
      hlsRef.current = hls;
      hls.loadSource(url);
      hls.attachMedia(audio);
      hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
        audio.play().then(() => {
          setIsPlaying(true);
          setIsLoading(false);
        }).catch((err) => {
          console.error("HLS Playback failed:", err);
          setHasError(true);
          setIsLoading(false);
          setIsPlaying(false);
        });
      });
      hls.on(window.Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          console.error("HLS Fatal Error:", data);
          setHasError(true);
          setIsLoading(false);
          setIsPlaying(false);
        }
      });
    } else {
      // Standard MP3/AAC streams or native Safari m3u8 support
      audio.src = url;
      audio.play().then(() => {
        setIsPlaying(true);
        setIsLoading(false);
      }).catch((err) => {
        console.error("Audio playback failed:", err);
        setHasError(true);
        setIsLoading(false);
        setIsPlaying(false);
      });
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      loadAndPlayStream(activeStation.url);
    }
  };

  const handleStationSelect = (station) => {
    if (activeStation.id === station.id) return;
    
    setActiveStation(station);
    setHasError(false);
    if (isPlaying) {
      loadAndPlayStream(station.url);
    }
  };

  return (
    <div className="glass h-full flex flex-col justify-between relative overflow-hidden group">
      {/* Decorative blurred background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-brand/10 p-2.5 rounded-2xl relative">
              <RadioIcon className="w-6 h-6 text-brand relative z-10" />
              {isPlaying && (
                <span className="absolute inset-0 bg-brand/20 rounded-2xl animate-ping opacity-50" />
              )}
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                {t('radio.title')}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="flex h-2 w-2">
                  <span className={`absolute inline-flex h-2 w-2 rounded-full opacity-75 ${isPlaying ? 'animate-ping bg-emerald-400' : 'bg-slate-400'}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? 'bg-emerald-500' : 'bg-slate-500'}`}></span>
                </span>
                <span className={`text-xs font-semibold uppercase tracking-widest ${isPlaying ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'}`}>
                  {isPlaying ? t('radio.live') : t('radio.offline')}
                </span>
              </div>
            </div>
          </div>
          
          {/* Main Play/Pause Button */}
          <button 
            onClick={togglePlay}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl active:scale-95 ${
              isPlaying 
                ? 'bg-brand text-white shadow-brand/30 hover:bg-emerald-700' 
                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-800/80'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-1" />
            )}
          </button>
        </div>

        {/* Currently Playing Status */}
        <div className="bg-brand/5 border border-brand/10 rounded-2xl p-4 sm:p-5 mb-6 flex items-center justify-between">
          <div className="flex-1 min-w-0 pr-4">
            <h3 className="text-lg sm:text-xl font-black tracking-tight truncate text-brand mb-1">
              {activeStation.name}
            </h3>
            <div className="flex items-center gap-2">
              <Music2 className="w-3.5 h-3.5 opacity-50" />
              <p className="text-[11px] font-bold tracking-widest uppercase opacity-60">
                {activeStation.frequency}
              </p>
            </div>
            {hasError && (
              <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mt-2">
                {t('radio.error')}
              </p>
            )}
          </div>

          {/* Equalizer Animation */}
          <div className="flex items-end gap-1 h-8 shrink-0">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i}
                className={`w-1.5 sm:w-2 bg-brand/60 rounded-t-sm transition-all duration-300 ${isPlaying ? 'animate-equalizer' : 'h-1'}`}
                style={{ 
                  animationDelay: `${i * 0.15}s`,
                  height: isPlaying ? '100%' : '4px' 
                }}
              />
            ))}
          </div>
        </div>

        {/* Station Selection Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 -mb-2">
          {availableStations.map((station) => (
            <button
              key={station.id}
              onClick={() => handleStationSelect(station)}
              className={`flex items-center justify-center px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 shrink-0 whitespace-nowrap border ${
                activeStation.id === station.id
                  ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20'
                  : 'bg-transparent text-brand/60 hover:bg-brand/5 hover:text-brand border-brand/20'
              }`}
            >
              {station.name}
            </button>
          ))}
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio ref={audioRef} preload="none" />
      
      {/* Equalizer CSS Keyframes */}
      <style>{`
        @keyframes equalizer {
          0% { height: 20%; }
          50% { height: 100%; }
          100% { height: 20%; }
        }
        .animate-equalizer {
          animation: equalizer 1.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
