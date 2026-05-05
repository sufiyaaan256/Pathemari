import { useState, useEffect } from 'react';
import { Newspaper, ExternalLink, Calendar, ArrowRight, Loader2, Zap, Clock, RefreshCw } from 'lucide-react';

const DISTRICT_URLS = {
  'Thiruvananthapuram': 'https://www.onmanorama.com/topic/destination/8/thiruvananthapuram.html',
  'Kollam': 'https://www.onmanorama.com/topic/destination/5/kollam.html',
  'Pathanamthitta': 'https://www.onmanorama.com/topic/destination/7/pathanamthitta.html',
  'Alappuzha': 'https://www.onmanorama.com/topic/destination/1/alappuzha.html',
  'Kottayam': 'https://www.onmanorama.com/topic/destination/5/kottayam.html',
  'Idukki': 'https://www.onmanorama.com/topic/destination/4/idukki.html',
  'Ernakulam': 'https://www.onmanorama.com/topic/destination/3/ernakulam.html',
  'Thrissur': 'https://www.onmanorama.com/topic/destination/8/thrissur.html',
  'Palakkad': 'https://www.onmanorama.com/topic/destination/7/palakkad.html',
  'Malappuram': 'https://www.onmanorama.com/topic/destination/5/malappuram.html',
  'Kozhikode': 'https://www.onmanorama.com/topic/destination/5/kozhikode.html',
  'Wayanad': 'https://www.onmanorama.com/topic/destination/9/wayanad.html',
  'Kannur': 'https://www.onmanorama.com/topic/destination/4/kannur.html',
  'Kasaragod': 'https://www.onmanorama.com/topic/destination/4/kasaragod.html'
};

const NEWSDATA_API_KEY = "bFMQJ3WeSFzBhutu8gHwiqvAlW8fwqoRYM9q6E3Ov-IjYtLL";

const DISTRICT_ML = {
  'Thiruvananthapuram': 'തിരുവനന്തപുരം',
  'Kollam': 'കൊല്ലം',
  'Pathanamthitta': 'പത്തനംതിട്ട',
  'Alappuzha': 'ആലപ്പുഴ',
  'Kottayam': 'കൊട്ടയം',
  'Idukki': 'ഇടുക്കി',
  'Ernakulam': 'എറണാകുളം',
  'Thrissur': 'തൃശൂർ',
  'Palakkad': 'പാലക്കാട്',
  'Malappuram': 'മലപ്പുറം',
  'Kozhikode': 'കോഴിക്കോട്',
  'Wayanad': 'വയനാട്',
  'Kannur': 'കണ്ണൂർ',
  'Kasaragod': 'കാസർഗോഡ്'
};

const CATEGORY_ML = {
  'Kerala': 'കേരളം',
  'India': 'ഇന്ത്യ',
  'World': 'ലോകം'
};

const NewsCard = ({ news, defaultUrl }) => {
  const publishTime = new Date(news.pubDate || Date.now());
  const now = new Date();
  const diffMinutes = Math.max(0, (now - publishTime) / (1000 * 60));
  const isUltraFresh = diffMinutes <= 180;

  return (
    <a 
      href={news.link || defaultUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-none w-[280px] sm:w-[320px] group relative p-6 rounded-[2rem] border border-brand/10 bg-brand/5 dark:bg-emerald-900/20 hover:border-brand/40 hover:bg-white dark:hover:bg-emerald-800/30 transition-all cursor-pointer flex flex-col h-[240px] overflow-hidden"
    >
      <div className="flex-1 overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 text-[11px] font-black text-brand tracking-widest">
            <Clock className="w-3.5 h-3.5 opacity-40" />
            <span className="opacity-80">
              {diffMinutes < 60 ? `${Math.floor(diffMinutes)}m ago` : 
               diffMinutes < 1440 ? `${Math.floor(diffMinutes/60)}h ago` : 
               publishTime.toLocaleDateString([], { month: 'short', day: 'numeric' })}
            </span>
          </div>
          {isUltraFresh && (
            <div className="flex items-center gap-1 text-[9px] font-black text-emerald-500 animate-pulse bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              <Zap className="w-2.5 h-2.5 fill-current" />
              BREAKING
            </div>
          )}
        </div>
        <h4 className="text-sm sm:text-base font-black leading-snug group-hover:text-brand transition-colors line-clamp-4">
          {news.title}
        </h4>
      </div>
      <div className="mt-4 pt-4 border-t border-brand/10 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 rounded-full bg-brand" />
          <span className="text-[10px] font-black text-brand uppercase tracking-[0.2em]">Full Story</span>
        </div>
        <ExternalLink className="w-4 h-4 text-brand" />
      </div>
    </a>
  );
};

const NewsRow = ({ title, items, defaultUrl, loading }) => (
  <div className="space-y-5">
    <div className="flex items-center justify-between px-2">
      <h4 className="text-xs font-black uppercase tracking-[0.3em] text-brand/60">{title}</h4>
    </div>
    <div className="flex gap-5 overflow-x-auto pb-6 px-2 no-scrollbar scroll-smooth">
      {loading ? (
        Array(4).fill(0).map((_, i) => (
          <div key={i} className="flex-none w-[280px] sm:w-[320px] h-[240px] rounded-[2rem] bg-brand/5 animate-pulse" />
        ))
      ) : items.length === 0 ? (
        <div className="flex-none w-full p-12 rounded-[2rem] bg-brand/5 border border-dashed border-brand/10 flex flex-col items-center justify-center text-center opacity-40 h-[240px]">
          <Loader2 className="w-8 h-8 mb-3 text-brand animate-spin" />
          <p className="text-xs font-black uppercase tracking-widest">Searching for latest breaking news...</p>
        </div>
      ) : (
        <>
          {items.map((news, i) => (
            <NewsCard key={i} news={news} defaultUrl={defaultUrl} />
          ))}
          <a 
            href={defaultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-none w-[200px] flex items-center justify-center p-6 rounded-[2rem] border border-dashed border-brand/30 bg-brand/5 hover:bg-brand/10 transition-all cursor-pointer group h-[240px]"
          >
            <div className="text-center">
              <div className="bg-brand/10 p-4 rounded-full mb-4 group-hover:bg-brand group-hover:text-white transition-all mx-auto w-fit">
                <ArrowRight className="w-6 h-6 text-brand group-hover:text-white" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-brand">View More</span>
            </div>
          </a>
        </>
      )}
    </div>
  </div>
);

export default function NewsSection({ country, district }) {
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('en');
  const [newsData, setNewsData] = useState({ district: [], kerala: [], india: [], country: [] });

  const fetchWithTimeout = async (url, options = {}, timeout = 6000) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(id);
      return response;
    } catch (e) {
      clearTimeout(id);
      throw e;
    }
  };

  const fetchFromNewsData = async (query) => {
    try {
      const url = `https://newsdata.io/api/1/latest?apikey=${NEWSDATA_API_KEY}&q=${encodeURIComponent(query)}&language=${language === 'ml' ? 'malayalam' : 'english'}&timezone=Asia/Kolkata`;
      const response = await fetchWithTimeout(url);
      const data = await response.json();
      
      if (data.status === "success" && data.results) {
        return data.results.map(item => ({
          title: item.title,
          link: item.link,
          pubDate: item.pubDate
        }));
      }
    } catch (e) {}
    return [];
  };

  const fetchLiveNews = async (query, isTopLevel = false) => {
    const langCode = language === 'ml' ? 'ml' : 'en';
    const ceid = language === 'ml' ? 'IN:ml' : 'IN:en';
    const rssUrl = isTopLevel 
      ? `https://news.google.com/rss?hl=${langCode}-IN&gl=IN&ceid=${ceid}`
      : `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=${langCode}-IN&gl=IN&ceid=${ceid}`;
    
    const timestamp = Date.now();
    const cleanUrl = rssUrl + (rssUrl.includes('?') ? '&' : '?') + `_t=${timestamp}`;

    const fetchFromProxy = async (proxyBase) => {
      const response = await fetchWithTimeout(`${proxyBase}${encodeURIComponent(cleanUrl)}`, {}, 6000);
      if (proxyBase.includes('rss2json')) {
        const data = await response.json();
        if (data.status !== 'ok') throw new Error('rss2json failed');
        return data.items.map(i => ({
          title: i.title.split(' - ')[0],
          link: i.link,
          pubDate: i.pubDate
        }));
      } else {
        const text = await response.text();
        const xml = new DOMParser().parseFromString(text, "text/xml");
        const items = Array.from(xml.querySelectorAll("item"));
        if (items.length === 0) throw new Error('Empty XML');
        return items.map(i => ({
          title: i.querySelector("title")?.textContent.split(' - ')[0] || "",
          link: i.querySelector("link")?.textContent || "",
          pubDate: i.querySelector("pubDate")?.textContent || ""
        }));
      }
    };

    try {
      const results = await Promise.any([
        fetchFromProxy(`https://corsproxy.io/?`),
        fetchFromProxy(`https://api.rss2json.com/v1/api.json?rss_url=`),
        fetchFromProxy(`https://api.allorigins.win/get?url=`)
      ]);
      return results.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate)).slice(0, 10);
    } catch (e) {
      return [];
    }
  };

  const fetchNews = async () => {
    setLoading(true);
    
    const districtQuery = language === 'ml' ? `${district}` : `${district} Kerala`;
    const keralaQuery = `Kerala`;
    const indiaQuery = `India`;
    const worldQuery = `${country.name}`;

    // Try NewsData API for ALL rows first (including Districts)
    const [dNews, kNews, iNews, cNews] = await Promise.all([
      fetchFromNewsData(districtQuery),
      fetchFromNewsData(keralaQuery),
      fetchFromNewsData(indiaQuery),
      fetchFromNewsData(worldQuery)
    ]);

    // Apply high-precision RSS fallbacks if the API returns no results for a specific query
    let finalD = dNews.length > 0 ? dNews : await fetchLiveNews(language === 'ml' ? `${district} കേരളം വാർത്ത` : `${district} kerala news`);
    let finalK = kNews.length > 0 ? kNews : await fetchLiveNews(language === 'ml' ? 'കേരളം' : 'kerala top news');
    let finalI = iNews.length > 0 ? iNews : await fetchLiveNews("", true);
    let finalC = cNews.length > 0 ? cNews : await fetchLiveNews(country.name + " latest news");

    setNewsData({ district: finalD, kerala: finalK, india: finalI, country: finalC });
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, [district, country, language]);

  return (
    <div className="glass flex flex-col gap-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-brand p-3 rounded-2xl shadow-lg shadow-brand/20">
            <Newspaper className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight">
              {language === 'ml' ? 'പ്രധാന വാർത്തകൾ' : 'Top News'}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[10px] font-black text-brand uppercase tracking-widest">
                {language === 'ml' ? 'ലൈവ് ന്യൂസ്റൂം' : 'Live Newsroom'}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative flex bg-brand/5 dark:bg-emerald-900/30 p-1 rounded-full border border-brand/10 w-28 h-12">
            <div className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-brand rounded-full transition-all duration-500 shadow-lg shadow-brand/20 ${language === 'en' ? 'left-1' : 'left-[calc(50%+2px)]'}`} />
            <button onClick={() => setLanguage('en')} className={`relative z-10 flex-1 grid place-items-center text-xl font-black transition-colors duration-300 ${language === 'en' ? 'text-white' : 'text-brand/40'}`}>A</button>
            <button onClick={() => setLanguage('ml')} className={`relative z-10 flex-1 grid place-items-center text-xl font-black transition-colors duration-300 ${language === 'ml' ? 'text-white' : 'text-brand/40'}`}><span className="mb-0.5">അ</span></button>
          </div>
          <button onClick={fetchNews} className="bg-brand/5 hover:bg-brand/10 p-3 rounded-full border border-brand/10 transition-all group" title="Refresh News">
            <RefreshCw className={`w-5 h-5 text-brand ${loading ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
          </button>
        </div>
      </div>

      <div className="space-y-12">
        <NewsRow 
          title={language === 'ml' ? DISTRICT_ML[district] : `${district} Pulse`} 
          items={newsData.district} 
          loading={loading} 
          defaultUrl={DISTRICT_URLS[district] || 'https://www.onmanorama.com/news/kerala.html'} 
        />
        <NewsRow 
          title={language === 'ml' ? CATEGORY_ML['Kerala'] : 'Kerala Highlights'} 
          items={newsData.kerala} 
          loading={loading} 
          defaultUrl="https://www.onmanorama.com/news/kerala.html" 
        />
        <NewsRow 
          title={language === 'ml' ? CATEGORY_ML['India'] : 'India Bulletin'} 
          items={newsData.india} 
          loading={loading} 
          defaultUrl="https://www.onmanorama.com/news/india.html" 
        />
        <NewsRow 
          title={language === 'ml' ? (country.name === 'UAE' ? 'യു.എ.ഇ' : CATEGORY_ML['World']) : `${country.name} & World`} 
          items={newsData.country} 
          loading={loading} 
          defaultUrl="https://www.onmanorama.com/news/world.html" 
        />
      </div>
    </div>
  );
}
