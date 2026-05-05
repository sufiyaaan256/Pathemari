import { useState, useEffect, useRef } from 'react';
import { MapPin, ChevronDown, Check, Search, Building2, Loader2, Globe2 } from 'lucide-react';
import { COUNTRIES, KERALA_DISTRICTS } from '../constants';

export default function LocationPicker({ onLocationChange }) {
  const [selectedCountry, setSelectedCountry] = useState(() => JSON.parse(localStorage.getItem('gulfMalayali_country')) || COUNTRIES[1]);
  const [selectedCity, setSelectedCity] = useState(() => localStorage.getItem('gulfMalayali_city') || selectedCountry.cities[0]);
  const [selectedDistrict, setSelectedDistrict] = useState(() => localStorage.getItem('gulfMalayali_district') || 'Thrissur');
  
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [isDistrictOpen, setIsDistrictOpen] = useState(false);
  
  const [citySearch, setCitySearch] = useState('');
  const [cityResults, setCityResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const countryRef = useRef(null);
  const cityRef = useRef(null);
  const districtRef = useRef(null);

  // Real-time city search
  useEffect(() => {
    const searchCities = async () => {
      setIsSearching(true);
      try {
        // If empty, fetch top cities for the country, otherwise search
        const query = citySearch.trim() || selectedCountry.name;
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=50&language=en&format=json`);
        const data = await response.json();
        
        if (data.results) {
          const countryCodes = { 'bahrain': 'BH', 'uae': 'AE', 'saudi': 'SA', 'qatar': 'QA', 'kuwait': 'KW', 'oman': 'OM' };
          const targetCode = countryCodes[selectedCountry.id];
          
          const filtered = data.results.filter(res => res.country_code === targetCode);
          setCityResults(filtered);
        }
      } catch (error) {
        console.error("City search failed:", error);
      } finally {
        setIsSearching(false);
      }
    };

    const timer = setTimeout(searchCities, citySearch ? 300 : 0);
    return () => clearTimeout(timer);
  }, [citySearch, selectedCountry]);

  const updateLocation = (country, city, district) => {
    localStorage.setItem('gulfMalayali_country', JSON.stringify(country));
    localStorage.setItem('gulfMalayali_city', city);
    localStorage.setItem('gulfMalayali_district', district);
    onLocationChange({ country, city, district });
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setSelectedCity(country.cities[0]);
    setIsCountryOpen(false);
    updateLocation(country, country.cities[0], selectedDistrict);
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setIsCityOpen(false);
    setCitySearch('');
    updateLocation(selectedCountry, city, selectedDistrict);
  };

  const handleDistrictSelect = (district) => {
    setSelectedDistrict(district);
    setIsDistrictOpen(false);
    updateLocation(selectedCountry, selectedCity, district);
  };

  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (countryRef.current && !countryRef.current.contains(e.target)) setIsCountryOpen(false);
      if (cityRef.current && !cityRef.current.contains(e.target)) setIsCityOpen(false);
      if (districtRef.current && !districtRef.current.contains(e.target)) setIsDistrictOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const renderPickerButton = (label, value, icon, onClick, isOpen, flag) => (
    <div className="flex-1 min-w-0">
      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand/40 mb-2 ml-1 block">{label}</label>
      <button 
        onClick={onClick} 
        className={`w-full glass !py-4 px-5 flex items-center justify-between group transition-all duration-300 ${
          isOpen ? 'ring-2 ring-brand border-transparent bg-brand/5' : 'hover:border-brand/40'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          {flag ? (
            <span className="text-2xl group-hover:scale-110 transition-transform">{flag}</span>
          ) : (
            <div className={`p-2 rounded-xl transition-colors ${isOpen ? 'bg-brand text-white' : 'bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white'}`}>
              {icon}
            </div>
          )}
          <span className="font-black tracking-tight text-lg truncate">{value}</span>
        </div>
        <ChevronDown className={`w-5 h-5 text-brand shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-180 opacity-100' : 'opacity-20'}`} />
      </button>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 mb-12 relative z-[210]">
      {/* Country Selection */}
      <div className="relative flex-1" ref={countryRef}>
        {renderPickerButton("Residence", selectedCountry.name, null, () => setIsCountryOpen(!isCountryOpen), isCountryOpen, selectedCountry.flag)}
        {isCountryOpen && (
          <div className="dropdown-card animate-fade-in">
            <div className="grid grid-cols-1 gap-1">
              {COUNTRIES.map(c => (
                <button 
                  key={c.id} 
                  onClick={() => handleCountrySelect(c)} 
                  className={`w-full px-4 py-3.5 rounded-2xl text-left flex items-center justify-between hover:bg-brand/5 transition-all group ${selectedCountry.id === c.id ? 'bg-brand/10' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl group-hover:scale-110 transition-transform">{c.flag}</span>
                    <span className={`font-black text-lg ${selectedCountry.id === c.id ? 'text-brand' : ''}`}>{c.name}</span>
                  </div>
                  {selectedCountry.id === c.id && <Check className="w-5 h-5 text-brand" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* City Selection */}
      <div className="relative flex-1" ref={cityRef}>
        {renderPickerButton("City", selectedCity, <Building2 className="w-5 h-5" />, () => setIsCityOpen(!isCityOpen), isCityOpen)}
        {isCityOpen && (
          <div className="dropdown-card animate-fade-in">
            <div className="sticky top-0 bg-[var(--surface-1)] pb-3 mb-2 border-b border-glass-border z-10">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand/30" />
                <input 
                  type="text"
                  placeholder={`Find a city in ${selectedCountry.name}...`}
                  className="w-full bg-white dark:bg-emerald-950/20 border-2 border-brand/10 rounded-2xl py-3.5 pl-12 pr-12 text-base font-black focus:outline-none focus:border-brand/40 text-brand placeholder:text-brand/20 transition-all"
                  value={citySearch}
                  autoFocus
                  onChange={(e) => setCitySearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
                {isSearching && <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand animate-spin" />}
              </div>
            </div>
            
            <div className="max-h-[400px] overflow-y-auto space-y-1 custom-scrollbar pr-1">
              {/* Combine hardcoded and API results when searching */}
              {(() => {
                const searchLower = citySearch.toLowerCase();
                const matchedHubs = !citySearch 
                  ? selectedCountry.cities 
                  : selectedCountry.cities.filter(c => c.toLowerCase().includes(searchLower));
                
                const hasResults = matchedHubs.length > 0 || cityResults.length > 0;

                return (
                  <>
                    {citySearch && (
                      <div 
                        onMouseDown={(e) => { 
                          e.preventDefault();
                          e.stopPropagation();
                          handleCitySelect(citySearch);
                        }} 
                        className="w-full px-4 py-3.5 rounded-2xl text-left flex items-center gap-3 hover:bg-brand/10 bg-brand/5 cursor-pointer text-brand border-b-2 border-brand/20 mb-3 shadow-lg ring-1 ring-brand/10"
                      >
                        <div className="p-2 bg-brand text-white rounded-xl shadow-md pointer-events-none">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col pointer-events-none">
                          <span className="font-black text-lg leading-tight">Use "{citySearch}"</span>
                          <span className="text-[10px] opacity-70 uppercase font-black tracking-[0.2em] mt-0.5">Confirm Custom Location</span>
                        </div>
                      </div>
                    )}

                    {!hasResults && !isSearching && !citySearch && (
                      <div className="py-8 text-center">
                        <Globe2 className="w-12 h-12 text-brand/10 mx-auto mb-3" />
                        <p className="text-sm font-black opacity-30">No places found in {selectedCountry.name}</p>
                      </div>
                    )}

                    {!hasResults && !isSearching && citySearch && matchedHubs.length === 0 && cityResults.length === 0 && (
                      <div className="py-4 text-center">
                        <p className="text-[10px] font-black opacity-30 uppercase tracking-widest">No existing matches found</p>
                      </div>
                    )}

                    {matchedHubs.length > 0 && (
                      <>
                        <p className="text-[10px] font-black text-brand/40 px-4 py-2 uppercase tracking-widest">
                          {citySearch ? 'Matching Neighborhoods' : 'Major Hubs & Neighborhoods'}
                        </p>
                        {matchedHubs.map(city => (
                          <div 
                            key={`hub-${city}`} 
                            onMouseDown={() => handleCitySelect(city)} 
                            className={`w-full px-4 py-3.5 rounded-2xl text-left flex items-center justify-between hover:bg-brand/5 cursor-pointer transition-all ${selectedCity === city ? 'bg-brand/10' : ''}`}
                          >
                            <span className={`font-black text-lg ${selectedCity === city ? 'text-brand' : ''}`}>{city}</span>
                            {selectedCity === city && <Check className="w-5 h-5 text-brand" />}
                          </div>
                        ))}
                        <div className="h-px bg-brand/10 my-2 mx-4" />
                      </>
                    )}

                    {cityResults.length > 0 && (
                      <>
                        <p className="text-[10px] font-black text-brand/40 px-4 py-2 uppercase tracking-widest">
                          {citySearch ? 'More Results' : `All Places in ${selectedCountry.name}`}
                        </p>
                        {cityResults.map(city => (
                          // Prevent duplicate if already in hubs
                          !matchedHubs.includes(city.name) && (
                            <button 
                              key={`${city.id}-${city.name}-${city.admin1}`} 
                              onClick={() => { setSelectedCity(city.name); setIsCityOpen(false); }} 
                              className={`w-full px-4 py-3.5 rounded-2xl text-left flex items-center justify-between hover:bg-brand/5 transition-all ${selectedCity === city.name ? 'bg-brand/10' : ''}`}
                            >
                              <div className="flex flex-col">
                                <span className={`font-black text-lg ${selectedCity === city.name ? 'text-brand' : ''}`}>{city.name}</span>
                                <span className="text-[10px] opacity-40 uppercase font-black tracking-widest">{city.admin1 || city.country}</span>
                              </div>
                              {selectedCity === city.name && <Check className="w-5 h-5 text-brand" />}
                            </button>
                          )
                        ))}
                      </>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>

      {/* Kerala District Selection */}
      <div className="relative flex-1" ref={districtRef}>
        {renderPickerButton("Kerala Home", selectedDistrict, <MapPin className="w-5 h-5" />, () => setIsDistrictOpen(!isDistrictOpen), isDistrictOpen)}
        {isDistrictOpen && (
          <div className="dropdown-card animate-fade-in">
            <div className="grid grid-cols-1 gap-1">
              {KERALA_DISTRICTS.map(d => (
                <button 
                  key={d} 
                  onClick={() => { setSelectedDistrict(d); setIsDistrictOpen(false); }} 
                  className={`w-full px-4 py-3.5 rounded-2xl text-left flex items-center justify-between hover:bg-brand/5 transition-all ${selectedDistrict === d ? 'bg-brand/10' : ''}`}
                >
                  <span className={`font-black text-lg ${selectedDistrict === d ? 'text-brand' : ''}`}>{d}</span>
                  {selectedDistrict === d && <Check className="w-5 h-5 text-brand" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
