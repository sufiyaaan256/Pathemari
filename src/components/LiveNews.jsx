import { useState, useRef } from 'react';
import { Radio, Tv, Play, Pause, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CHANNELS = [
  { id: '1wECsnGZcfc', name: '24 News', desc: 'Leading 24-hour Malayalam news channel with deep regional coverage.' },
  { id: 's0LLVQeMmtU', name: 'Asianet News', desc: 'Kerala\'s most trusted news source with global Malayali reach.' },
  { id: '-8d8-c0yvyU', name: 'Media One', desc: 'Comprehensive analysis and unbiased reporting on local and global affairs.' },
  { id: 'tgBTspqA5nY', name: 'Manorama News', desc: 'The digital frontier of Kerala\'s premier media house.' },
  { id: 'nObUcHKZEGY', name: 'Reporter TV', desc: 'Bold, innovative journalism and live talk shows 24/7.' }
];

export default function LiveNews() {
  const { t } = useLanguage();
  const [activeChannel, setActiveChannel] = useState(null);
  const scrollRef = useRef(null);
  const channelRefs = useRef({});

  const handleChannelClick = (channelId) => {
    if (activeChannel === channelId) {
      setActiveChannel(null);
    } else {
      setActiveChannel(channelId);
      setTimeout(() => {
        channelRefs.current[channelId]?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }, 100);
    }
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="glass flex flex-col gap-8 relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 px-2">
        <div className="flex items-center gap-4">
          <div className="bg-brand p-3 rounded-2xl shadow-lg shadow-brand/20">
            <Radio className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-brand uppercase">{t('news.title')}</h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              <p className="text-[10px] font-black text-brand/60 uppercase tracking-widest">Global Malayalam Broadcast</p>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="hidden sm:flex items-center gap-2">
          <button 
            onClick={() => scroll('left')}
            className="p-3 rounded-xl bg-brand/5 hover:bg-brand/10 text-brand border border-brand/10 transition-all active:scale-90"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-3 rounded-xl bg-brand/5 hover:bg-brand/10 text-brand border border-brand/10 transition-all active:scale-90"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-4 md:gap-6 lg:gap-8 overflow-x-auto pb-10 px-2 no-scrollbar snap-x snap-mandatory items-start scroll-smooth"
      >
        {CHANNELS.map((channel) => (
          <div 
            key={channel.id}
            ref={el => channelRefs.current[channel.id] = el}
            className="flex-none snap-center flex flex-col transition-all duration-500"
            style={{ 
              width: activeChannel === channel.id 
                ? 'min(850px, calc(100vw - 3rem))' 
                : activeChannel === null 
                  ? 'min(480px, calc(100vw - 4rem))' 
                  : 'min(400px, calc(100vw - 6rem))'
            }}
          >
            <div 
              className={`aspect-video rounded-[1.5rem] md:rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden relative group transition-all duration-700 cursor-pointer border-2 ${
                activeChannel === channel.id 
                  ? 'border-brand z-20 shadow-2xl' 
                  : activeChannel === null 
                    ? 'border-white/10 opacity-100 hover:border-brand/40'
                    : 'border-white/5 opacity-40 grayscale scale-95'
              }`}
              onMouseDown={() => handleChannelClick(channel.id)}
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
                    src={`https://img.youtube.com/vi/${channel.id}/hqdefault.jpg`}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                    alt={channel.name}
                  />
                )}
              </div>

              {activeChannel === channel.id && (
                <div className="absolute top-4 right-4 z-50">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setActiveChannel(null); }}
                    className="p-3 rounded-2xl bg-brand text-white shadow-xl hover:scale-110 active:scale-95 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              {activeChannel !== channel.id && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-transparent transition-all">
                  <div className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl group-hover:scale-110 transition-all">
                    <Play className="w-6 h-6 text-white fill-current" />
                  </div>
                </div>
              )}
            </div>

            {/* Info Section - Ultra-compact for small windows */}
            <div className="mt-3 sm:mt-5 px-1 space-y-1 sm:space-y-2">
              <h4 className="text-base sm:text-xl lg:text-2xl font-black uppercase leading-tight text-main truncate sm:whitespace-normal">
                {channel.name}
              </h4>
              <p className="text-[10px] sm:text-xs lg:text-sm font-bold leading-relaxed opacity-70 line-clamp-2 sm:line-clamp-none">
                {channel.desc}
              </p>
              {activeChannel === channel.id && (
                <div className="flex items-center gap-1.5 text-brand font-black text-[8px] sm:text-[10px] uppercase tracking-widest bg-brand/10 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl border border-brand/20 w-fit mt-2 sm:mt-4">
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-brand animate-pulse" />
                  Live Broadcast
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Swipe Indicator */}
      <div className="sm:hidden flex justify-center gap-2 pb-6">
        <ChevronLeft className="w-4 h-4 text-brand animate-pulse" />
        <span className="text-[10px] font-black text-brand/40 uppercase tracking-widest">Swipe for more</span>
        <ChevronRight className="w-4 h-4 text-brand animate-pulse" />
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .text-main { color: var(--text-main); }
      `}</style>
    </div>
  );
}
