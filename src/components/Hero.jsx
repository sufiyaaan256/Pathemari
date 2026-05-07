import LocationPicker from './LocationPicker';
import { useLanguage } from '../context/LanguageContext';

export default function Hero({ setLocation }) {
  const { t } = useLanguage();

  return (
    <div className="mb-12 sm:mb-20">
      <div className="mb-8 sm:mb-12">
        <h2 className="text-[clamp(1.5rem,8.5vw,6rem)] font-black mb-4 leading-[1.1] tracking-tight animate-fade-in-up delay-200">
          <span className="whitespace-nowrap tracking-tighter inline-block">{t('hero.greeting')}</span> <br className="sm:hidden" /> <span className="text-brand">{t('hero.pravasi')}</span>
        </h2>
        <p 
          className="opacity-low font-bold text-[clamp(0.875rem,3.5vw,1.875rem)] tracking-tight max-w-4xl leading-relaxed animate-fade-in-up delay-300"
          dangerouslySetInnerHTML={{ __html: t('hero.subtitle') }}
        />
      </div>
      <div className="relative z-[400] animate-fade-in-up delay-400">
        <LocationPicker onLocationChange={setLocation} />
      </div>
    </div>
  );
}
