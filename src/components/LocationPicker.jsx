import { useState, useEffect, useRef } from 'react';
import { MapPin, ChevronDown, Check } from 'lucide-react';
import { COUNTRIES, KERALA_DISTRICTS } from '../constants';

export default function LocationPicker({ onLocationChange }) {
  const [selectedCountry, setSelectedCountry] = useState(() => JSON.parse(localStorage.getItem('gulfMalayali_country')) || COUNTRIES[1]);
  const [selectedDistrict, setSelectedDistrict] = useState(() => localStorage.getItem('gulfMalayali_district') || 'Thrissur');
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [isDistrictOpen, setIsDistrictOpen] = useState(false);
  const countryRef = useRef(null);
  const districtRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('gulfMalayali_country', JSON.stringify(selectedCountry));
    localStorage.setItem('gulfMalayali_district', selectedDistrict);
    onLocationChange({ country: selectedCountry, district: selectedDistrict });
  }, [selectedCountry, selectedDistrict, onLocationChange]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (countryRef.current && !countryRef.current.contains(e.target)) setIsCountryOpen(false);
      if (districtRef.current && !districtRef.current.contains(e.target)) setIsDistrictOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-6 mb-12 relative z-[210]">
      <div className="relative flex-1" ref={countryRef}>
        <label className="text-muted mb-2 ml-1 block">Residence</label>
        <button 
          onClick={() => setIsCountryOpen(!isCountryOpen)} 
          className="w-full glass !py-4 flex items-center justify-between group hover:border-brand/40"
        >
          <div className="flex items-center gap-4">
            <span className="text-2xl group-hover:scale-110 transition-transform">{selectedCountry.flag}</span>
            <span className="font-black tracking-tight text-lg">{selectedCountry.name}</span>
          </div>
          <ChevronDown className={`w-5 h-5 text-brand opacity-30 transition-transform ${isCountryOpen ? 'rotate-180' : ''}`} />
        </button>
        {isCountryOpen && (
          <div className="dropdown-card">
            {COUNTRIES.map(c => (
              <button 
                key={c.id} 
                onClick={() => { setSelectedCountry(c); setIsCountryOpen(false); }} 
                className={`w-full px-4 py-3 rounded-2xl text-left flex items-center justify-between hover:bg-brand/5 transition-all ${selectedCountry.id === c.id ? 'bg-brand/10' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-xl">{c.flag}</span>
                  <span className={`font-bold ${selectedCountry.id === c.id ? 'text-brand' : ''}`}>{c.name}</span>
                </div>
                {selectedCountry.id === c.id && <Check className="w-4 h-4 text-brand" />}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative flex-1" ref={districtRef}>
        <label className="text-muted mb-2 ml-1 block">Home</label>
        <button 
          onClick={() => setIsDistrictOpen(!isDistrictOpen)} 
          className="w-full glass !py-4 flex items-center justify-between group hover:border-brand/40"
        >
          <div className="flex items-center gap-4">
            <div className="p-2 bg-brand/10 rounded-xl text-brand group-hover:bg-brand group-hover:text-white transition-colors">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="font-black tracking-tight text-lg">{selectedDistrict}</span>
          </div>
          <ChevronDown className={`w-5 h-5 text-brand opacity-30 transition-transform ${isDistrictOpen ? 'rotate-180' : ''}`} />
        </button>
        {isDistrictOpen && (
          <div className="dropdown-card">
            {KERALA_DISTRICTS.map(d => (
              <button 
                key={d} 
                onClick={() => { setSelectedDistrict(d); setIsDistrictOpen(false); }} 
                className={`w-full px-4 py-3 rounded-2xl text-left flex items-center justify-between hover:bg-brand/5 transition-all ${selectedDistrict === d ? 'bg-brand/10' : ''}`}
              >
                <span className={`font-bold ${selectedDistrict === d ? 'text-brand' : ''}`}>{d}</span>
                {selectedDistrict === d && <Check className="w-4 h-4 text-brand" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
