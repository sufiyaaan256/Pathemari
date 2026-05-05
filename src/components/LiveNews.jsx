import { useState, useRef, useEffect } from 'react';
import { Radio, Tv, Maximize2, Volume2, VolumeX, Play, Pause, X } from 'lucide-react';

const CHANNELS = [
  { id: '1wECsnGZcfc', name: '24 News', desc: 'Leading 24-hour Malayalam news channel with deep regional coverage.' },
  { id: 's0LLVQeMmtU', name: 'Asianet News', desc: 'Kerala\'s most trusted news source with global Malayali reach.' },
  { id: '-8d8-c0yvyU', name: 'Media One', desc: 'Comprehensive analysis and unbiased reporting on local and global affairs.' },
  { id: 'tgBTspqA5nY', name: 'Manorama News', desc: 'The digital frontier of Kerala\'s premier media house.' },
  { id: 'nObUcHKZEGY', name: 'Reporter TV', desc: 'Bold, innovative journalism and live talk shows 24/7.' }
];

export default function LiveNews() {
  const [activeChannel, setActiveChannel] = useState(null);
  const scrollRef = useRef(null);
  const channelRefs = useRef({});

  const handleChannelClick = (channelId) => {
    if (activeChannel === channelId) {
      setActiveChannel(null);
    } else {
      setActiveChannel(channelId);
      // Smooth scroll to center
      setTimeout(() => {
        channelRefs.current[channelId]?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }, 100);
    }
  };

  const toggleFullscreen = (id) => {
    const el = document.getElementById(`player-${id}`);
    if (el) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        el.requestFullscreen().catch(err => console.error(err));
      }
    }
  };

  return (
    <div className="glass flex flex-col gap-10 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-brand p-3 rounded-2xl shadow-lg shadow-brand/20">
            <Radio className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight text-brand uppercase">Live Network</h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              <p className="text-[10px] font-black text-brand/60 uppercase tracking-widest">Global Malayalam Broadcast</p>
            </div>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto pb-20 px-2 no-scrollbar snap-x snap-mandatory items-start"
      >
        {CHANNELS.map((channel) => (
          <div 
            key={channel.id}
            ref={el => channelRefs.current[channel.id] = el}
            className="flex-none snap-center flex flex-col"
            style={{ width: activeChannel === channel.id ? 'min(92vw, 850px)' : activeChannel === null ? '480px' : '400px' }}
          >
            <div 
              id={`player-${channel.id}`}
              className={`aspect-video rounded-[2.5rem] overflow-hidden relative group transition-all duration-700 cursor-pointer border-2 ${
                activeChannel === channel.id 
                  ? 'border-brand z-20 shadow-2xl shadow-brand/40 ring-8 ring-brand/5' 
                  : activeChannel === null 
                    ? 'border-white/10 opacity-100'
                    : 'border-white/5 opacity-5 grayscale blur-3xl scale-90 pointer-events-none'
              }`}
              onClick={() => handleChannelClick(channel.id)}
            >
              <div className="absolute inset-0 bg-black">
                {activeChannel === channel.id ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${channel.id}?autoplay=1&mute=0&controls=1&modestbranding=1&rel=0&iv_load_policy=3&showinfo=0&fs=1`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    title={channel.name}
                  />
                ) : (
                  <img 
                    src={`https://img.youtube.com/vi/${channel.id}/maxresdefault.jpg`}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                    alt={channel.name}
                  />
                )}
              </div>

              {activeChannel === channel.id && (
                <div className="absolute top-6 right-6 flex items-center gap-3 z-50 animate-fade-in">
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleFullscreen(activeChannel); }}
                    className="p-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-brand transition-all shadow-xl"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setActiveChannel(null); }}
                    className="p-3 rounded-2xl bg-brand text-white shadow-xl shadow-brand/40 hover:scale-110 active:scale-95 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              {activeChannel !== channel.id && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-transparent transition-all">
                  <div className="p-5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl group-hover:scale-110 transition-all">
                    <Play className="w-8 h-8 text-white fill-current" />
                  </div>
                </div>
              )}
            </div>

            {/* Info Section - Theme Connected */}
            <div className="mt-6 px-2 space-y-2">
              <h4 className="text-xl sm:text-2xl font-black uppercase leading-tight" style={{ color: 'var(--text-main)' }}>
                {channel.name}
              </h4>
              <p className="text-sm font-black leading-relaxed max-w-[400px]" style={{ color: 'var(--text-main)', opacity: 1 }}>
                {channel.desc}
              </p>
              {activeChannel === channel.id && (
                <div className="flex items-center gap-2 text-brand font-black text-[10px] uppercase tracking-widest bg-brand/10 px-4 py-2 rounded-xl border border-brand/20 w-fit mt-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                  Live Broadcast
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
