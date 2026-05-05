import { useState, useRef, useEffect } from 'react';
import { Radio, Tv, Maximize2, Volume2, VolumeX, Play, Pause } from 'lucide-react';

const CHANNELS = [
  { id: '1wECsnGZcfc', name: '24 News', logo: 'https://yt3.googleusercontent.com/ytc/AIdro_n_F_K_L_G_R_K_S_Q_U_B_U_K_U_K=s176-c-k-c0x00ffffff-no-rj' },
  { id: 's0LLVQeMmtU', name: 'Asianet News', logo: 'https://yt3.googleusercontent.com/ytc/AIdro_n_F_K_L_G_R_K_S_Q_U_B_U_K_U_K=s176-c-k-c0x00ffffff-no-rj' },
  { id: '-8d8-c0yvyU', name: 'Media One', logo: 'https://yt3.googleusercontent.com/ytc/AIdro_n_F_K_L_G_R_K_S_Q_U_B_U_K_U_K=s176-c-k-c0x00ffffff-no-rj' },
  { id: 'tgBTspqA5nY', name: 'Manorama News', logo: 'https://yt3.googleusercontent.com/ytc/AIdro_n_F_K_L_G_R_K_S_Q_U_B_U_K_U_K=s176-c-k-c0x00ffffff-no-rj' },
  { id: 'nObUcHKZEGY', name: 'Reporter TV', logo: 'https://yt3.googleusercontent.com/ytc/AIdro_n_F_K_L_G_R_K_S_Q_U_B_U_K_U_K=s176-c-k-c0x00ffffff-no-rj' }
];

export default function LiveNews() {
  const [activeChannel, setActiveChannel] = useState(null);
  const scrollRef = useRef(null);

  return (
    <div className="glass flex flex-col gap-8 overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-red-500 p-3 rounded-2xl shadow-lg shadow-red-500/20 animate-pulse">
            <Radio className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight">Live News</h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">24/7 Global Broadcast</p>
            </div>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 px-2 no-scrollbar snap-x snap-mandatory"
      >
        {CHANNELS.map((channel) => (
          <div 
            key={channel.id}
            className={`flex-none w-[320px] sm:w-[450px] aspect-video rounded-[2.5rem] overflow-hidden relative group snap-center transition-all duration-700 cursor-pointer border-2 ${
              activeChannel === channel.id 
                ? 'border-brand scale-105 z-10 shadow-2xl shadow-brand/20' 
                : 'border-white/10 opacity-60 grayscale-[0.5] blur-[1px] scale-95'
            }`}
            onClick={() => setActiveChannel(activeChannel === channel.id ? null : channel.id)}
          >
            {/* Background Ambient Glow */}
            {activeChannel === channel.id && (
              <div className="absolute inset-0 bg-brand/20 animate-pulse pointer-events-none" />
            )}

            {/* Video Container */}
            <div className="absolute inset-0 bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${channel.id}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&iv_load_policy=3&showinfo=0`}
                className="w-full h-full pointer-events-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                title={channel.name}
              />
            </div>

            {/* Overlay Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-500 ${activeChannel === channel.id ? 'opacity-0' : 'opacity-100'}`} />

            {/* Channel Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 grid place-items-center">
                  <Tv className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-black text-sm uppercase tracking-widest">{channel.name}</p>
                  <p className="text-red-500 text-[10px] font-bold tracking-tighter flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-red-500 animate-ping" />
                    LIVE NOW
                  </p>
                </div>
              </div>
              
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                {activeChannel === channel.id ? <Maximize2 className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white fill-current" />}
              </div>
            </div>

            {/* Mute/Unmute Indicator */}
            {activeChannel === channel.id && (
              <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center gap-2 text-[10px] font-bold text-white uppercase tracking-widest">
                <VolumeX className="w-3 h-3" />
                Muted by default
              </div>
            )}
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
