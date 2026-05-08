import { ShoppingBag, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const D4D_URLS = {
  bahrain: 'https://d4donline.com/en/bahrain',
  uae: 'https://d4donline.com/en/uae',
  saudi: 'https://d4donline.com/en/saudi-arabia',
  qatar: 'https://d4donline.com/en/qatar',
  kuwait: 'https://d4donline.com/en/kuwait',
  oman: 'https://d4donline.com/en/oman'
};

const POPULAR_STORES = {
  bahrain: ['Lulu', 'Carrefour', 'Al Jazira', 'Nesto', 'Dana Mall'],
  uae: ['Lulu', 'Carrefour', 'Nesto', 'Union Coop', 'Spinneys'],
  saudi: ['Lulu', 'Carrefour', 'Panda', 'Danube', 'Tamimi'],
  qatar: ['Lulu', 'Carrefour', 'Monoprix', 'Spar', 'Al Meera'],
  kuwait: ['Lulu', 'Carrefour', 'Sultan Center', 'Geant', 'Saveco'],
  oman: ['Lulu', 'Carrefour', 'Nesto', 'Al Fair', 'Spar']
};

export default function WeeklyOffers({ country }) {
  const { t } = useLanguage();
  const countryId = country.id.toLowerCase();
  const stores = POPULAR_STORES[countryId] || [];
  const d4dUrl = D4D_URLS[countryId] || 'https://d4donline.com';

  return (
    <div className="glass h-full flex flex-col justify-between group overflow-hidden relative min-h-[320px]">
      {/* Background Decorative Glow */}
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-brand/5 rounded-full blur-3xl group-hover:bg-brand/10 transition-colors duration-700 pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-brand/10 p-2.5 rounded-2xl group-hover:scale-110 transition-transform duration-500">
              <ShoppingBag className="w-6 h-6 text-brand" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                {t('offers.title')}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-[0.2em]">
                  {t('offers.subtitle')}
                </span>
              </div>
            </div>
          </div>
          
          <div className="hidden sm:block">
             <div className="px-3 py-1 bg-brand/5 border border-brand/10 rounded-lg text-[10px] font-black text-brand/60 uppercase tracking-widest">
                Deep Linked
             </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 bg-brand/5 rounded-[2rem] border border-brand/10 mb-6 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-2xl font-black tracking-tight">
              {t('offers.week_in')} <span className="text-brand">{country.name}</span>
            </h3>
            <span className="text-lg">{country.flag}</span>
          </div>
          
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {stores.map((store) => (
              <span 
                key={store}
                className="text-xs font-bold text-brand/40 flex items-center gap-1.5 cursor-default"
              >
                <div className="w-1 h-1 rounded-full bg-brand/30" />
                {store}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        <a 
          href={d4dUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto sm:min-w-[320px] bg-gradient-to-r from-brand to-emerald-500 hover:from-brand-dark hover:to-brand text-white font-black py-5 px-10 rounded-2xl flex items-center justify-center gap-4 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-brand/30 group/btn"
        >
          <span className="text-lg tracking-tight">{t('offers.browse')}</span>
          <ExternalLink className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </a>
        
        <div className="flex items-center gap-2 text-[10px] font-black text-brand/40 uppercase tracking-[0.2em]">
          <span>Powered by</span>
          <a 
            href="https://www.facebook.com/d4donline" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-brand/60 hover:text-brand transition-colors decoration-brand/20 underline-offset-4 hover:underline"
          >
            D4D Online
          </a>
        </div>
      </div>
    </div>
  );
}
