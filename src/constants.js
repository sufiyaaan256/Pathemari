export const COUNTRIES = [
  { id: 'bahrain', name: 'Bahrain', flag: '🇧🇭', currency: 'BHD', currencyName: 'Bahraini Dinar', cities: ['Manama'], timezone: 'Asia/Bahrain', coords: { lat: 26.2285, lon: 50.5860 } },
  { id: 'uae', name: 'UAE', flag: '🇦🇪', currency: 'AED', currencyName: 'UAE Dirham', cities: ['Dubai'], timezone: 'Asia/Dubai', coords: { lat: 25.2048, lon: 55.2708 } },
  { id: 'saudi', name: 'Saudi Arabia', flag: '🇸🇦', currency: 'SAR', currencyName: 'Saudi Riyal', cities: ['Riyadh'], timezone: 'Asia/Riyadh', coords: { lat: 24.7136, lon: 46.6753 } },
  { id: 'qatar', name: 'Qatar', flag: '🇶🇦', currency: 'QAR', currencyName: 'Qatari Riyal', cities: ['Doha'], timezone: 'Asia/Qatar', coords: { lat: 25.2854, lon: 51.5310 } },
  { id: 'kuwait', name: 'Kuwait', flag: '🇰🇼', currency: 'KWD', currencyName: 'Kuwaiti Dinar', cities: ['Kuwait City'], timezone: 'Asia/Kuwait', coords: { lat: 29.3759, lon: 47.9774 } },
  { id: 'oman', name: 'Oman', flag: '🇴🇲', currency: 'OMR', currencyName: 'Omani Rial', cities: ['Muscat'], timezone: 'Asia/Muscat', coords: { lat: 23.5859, lon: 58.4059 } },
];

export const DISTRICT_COORDS = {
  'Thiruvananthapuram': { lat: 8.5241, lon: 76.9366 },
  'Kollam': { lat: 8.8932, lon: 76.6141 },
  'Pathanamthitta': { lat: 9.2648, lon: 76.7870 },
  'Alappuzha': { lat: 9.4981, lon: 76.3329 },
  'Kottayam': { lat: 9.5916, lon: 76.5222 },
  'Idukki': { lat: 9.9189, lon: 77.1025 },
  'Ernakulam': { lat: 9.9816, lon: 76.2999 },
  'Thrissur': { lat: 10.5276, lon: 76.2144 },
  'Palakkad': { lat: 10.7867, lon: 76.6547 },
  'Malappuram': { lat: 11.0735, lon: 76.0740 },
  'Kozhikode': { lat: 11.2588, lon: 75.7804 },
  'Wayanad': { lat: 11.6854, lon: 76.1320 },
  'Kannur': { lat: 11.8745, lon: 75.3704 },
  'Kasaragod': { lat: 12.5101, lon: 74.9852 }
};

export const KERALA_DISTRICTS = Object.keys(DISTRICT_COORDS);

export const NEWS_TAGS = ['Kerala', 'Gulf', 'World'];
