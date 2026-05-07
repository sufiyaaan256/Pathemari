import React from 'react';
import { Fuel, Droplets, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FUEL_DATA = {
  uae: {
    currency: 'AED',
    types: [
      { id: 'super98', label: 'fuel.super98', price: '3.66', color: 'bg-red-500' },
      { id: 'special95', label: 'fuel.special95', price: '3.55', color: 'bg-emerald-500' },
      { id: 'eplus91', label: 'fuel.eplus91', price: '3.48', color: 'bg-orange-500' },
      { id: 'diesel', label: 'fuel.diesel', price: '4.69', color: 'bg-blue-600' }
    ]
  },
  qatar: {
    currency: 'QAR',
    types: [
      { id: 'super95', label: 'fuel.super95', price: '2.10', color: 'bg-red-500' },
      { id: 'premium91', label: 'fuel.premium91', price: '1.90', color: 'bg-emerald-500' },
      { id: 'diesel', label: 'fuel.diesel', price: '2.05', color: 'bg-blue-600' }
    ]
  },
  saudi: {
    currency: 'SAR',
    types: [
      { id: '95', label: 'fuel.95', price: '2.33', color: 'bg-red-500' },
      { id: '91', label: 'fuel.91', price: '2.18', color: 'bg-emerald-500' },
      { id: 'diesel', label: 'fuel.diesel', price: '1.79', color: 'bg-blue-600' }
    ]
  },
  oman: {
    currency: 'OMR',
    types: [
      { id: 'm95', label: 'fuel.m95', price: '0.239', color: 'bg-red-500' },
      { id: 'm91', label: 'fuel.m91', price: '0.229', color: 'bg-emerald-500' },
      { id: 'diesel', label: 'fuel.diesel', price: '0.258', color: 'bg-blue-600' }
    ]
  },
  bahrain: {
    currency: 'BHD',
    types: [
      { id: 'mumtaz', label: 'fuel.mumtaz', price: '0.269', color: 'bg-red-500' },
      { id: 'jayyid', label: 'fuel.jayyid', price: '0.233', color: 'bg-emerald-500' },
      { id: 'diesel', label: 'fuel.diesel', price: '0.229', color: 'bg-blue-600' }
    ]
  },
  kuwait: {
    currency: 'KWD',
    types: [
      { id: 'ultra', label: 'fuel.ultra', price: '0.200', color: 'bg-red-500' },
      { id: 'super', label: 'fuel.95', price: '0.105', color: 'bg-emerald-500' },
      { id: 'premium', label: 'fuel.91', price: '0.085', color: 'bg-brand/60' },
      { id: 'diesel', label: 'fuel.diesel', price: '0.115', color: 'bg-blue-600' }
    ]
  }
};

const FuelPrices = ({ country }) => {
  const { t } = useLanguage();
  const countryData = FUEL_DATA[country.id.toLowerCase()] || FUEL_DATA.uae;

  return (
    <div className="glass h-full flex flex-col relative overflow-hidden group">
      {/* Decorative gradient background */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none group-hover:bg-brand/10 transition-colors duration-500" />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-brand/10 p-2 rounded-xl group-hover:scale-110 transition-transform duration-500">
              <Fuel className="w-5 h-5 text-brand" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-brand">
                {t('fuel.title')}
              </h3>
              <p className="text-[10px] font-black text-brand/40 uppercase tracking-widest leading-tight">
                {t('fuel.subtitle')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-brand/5 px-2 py-1 rounded-lg border border-brand/10">
            <Info className="w-3 h-3 text-brand/40" />
            <span className="text-[10px] font-bold text-brand/60 uppercase tracking-tighter italic">
              {t('fuel.updated')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
          {countryData.types.map((type) => (
            <div 
              key={type.id} 
              className="relative bg-brand/5 dark:bg-brand/10 border border-brand/10 dark:border-brand/20 rounded-xl p-3 flex items-center justify-between hover:border-brand/40 transition-all duration-300 group/item"
            >
              <div className="flex items-center gap-3">
                <div className={`w-1 h-6 rounded-full ${type.color} shadow-sm group-hover/item:scale-y-125 transition-transform duration-300`} />
                <div>
                  <h4 className="text-[11px] font-black text-brand/80 dark:text-brand-accent uppercase tracking-widest mb-0.5">
                    {t(type.label)}
                  </h4>
                  <p className="text-[9px] font-bold text-brand/40 lowercase italic">
                    {t('fuel.perLitre')}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-baseline justify-end gap-1">
                  <span className="text-xl font-black tracking-tighter text-brand leading-none">
                    {type.price}
                  </span>
                  <span className="text-[10px] font-black text-brand/40 uppercase">
                    {countryData.currency}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-brand/5">
          <p className="text-[9px] font-bold opacity-30 text-center uppercase tracking-widest italic">
            * {t('fuel.disclaimer')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FuelPrices;
