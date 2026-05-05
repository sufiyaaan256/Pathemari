import { useState } from 'react';
import { Newspaper, ExternalLink, Calendar } from 'lucide-react';

export default function NewsSection() {
  const [language, setLanguage] = useState('en'); // 'en' or 'ml'

  const mockNews = [
    { id: 1, title: 'Kerala prepares for upcoming monsoon season with new protocols', tag: 'Kerala', time: '2h ago' },
    { id: 2, title: 'New air travel regulations announced for Gulf-India corridor', tag: 'Gulf', time: '4h ago' },
    { id: 3, title: 'Global gold prices witness slight dip, local markets respond', tag: 'World', time: '5h ago' },
    { id: 4, title: 'Major infrastructure project in Kochi set to complete by year-end', tag: 'Kerala', time: '6h ago' },
    { id: 5, title: 'Expatriate welfare schemes expanded by state government', tag: 'Gulf', time: '8h ago' },
    { id: 6, title: 'Tech summit in Thiruvananthapuram attracts global investors', tag: 'Kerala', time: '10h ago' },
  ];

  return (
    <div className="glass flex flex-col h-full">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="bg-brand p-3 rounded-2xl shadow-lg shadow-brand/20">
            <Newspaper className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight">Top News</h3>
            <p className="text-[10px] font-black text-brand uppercase tracking-widest mt-1">Source: Manorama RSS</p>
          </div>
        </div>
        
        {/* Language Switch - Animated Apple Style Pill */}
        <div className="relative flex bg-brand/5 dark:bg-emerald-900/30 p-1 rounded-full border border-brand/10 w-28 h-12">
          {/* Animated Background Slider */}
          <div 
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-brand rounded-full transition-all duration-300 ease-in-out shadow-lg shadow-brand/30 ${
              language === 'en' ? 'left-1' : 'left-[calc(50%+3px)]'
            }`}
          />
          
          <button 
            onClick={() => setLanguage('en')}
            className={`relative z-10 flex-1 flex items-center justify-center text-xl font-black transition-colors duration-300 ${
              language === 'en' ? 'text-white' : 'text-brand opacity-40 hover:opacity-100'
            }`}
          >
            A
          </button>
          <button 
            onClick={() => setLanguage('ml')}
            className={`relative z-10 flex-1 flex items-center justify-center text-xl font-black transition-colors duration-300 ${
              language === 'ml' ? 'text-white' : 'text-brand opacity-40 hover:opacity-100'
            }`}
          >
            <span className="mb-0.5">അ</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockNews.map((news) => (
          <div key={news.id} className="group relative p-6 rounded-3xl border border-brand/10 bg-brand/5 dark:bg-emerald-900/20 hover:border-brand/40 hover:bg-white dark:hover:bg-emerald-800/30 transition-all cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <span className={`text-[9px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider ${
                news.tag === 'Kerala' ? 'bg-emerald-500 text-white' : 
                news.tag === 'Gulf' ? 'bg-blue-500 text-white' : 'bg-brand text-white'
              }`}>
                {news.tag}
              </span>
              <div className="flex items-center gap-1 text-[10px] font-bold opacity-40 uppercase tracking-widest">
                <Calendar className="w-3 h-3" />
                {news.time}
              </div>
            </div>
            <h4 className="text-base font-black leading-snug group-hover:text-brand transition-colors line-clamp-3">
              {news.title}
            </h4>
            <div className="mt-6 pt-4 border-t border-brand/10 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
              <span className="text-[10px] font-black text-brand uppercase tracking-widest">Read Article</span>
              <ExternalLink className="w-4 h-4 text-brand" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
