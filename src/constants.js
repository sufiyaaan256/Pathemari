export const COUNTRIES = [
  { id: 'bahrain', name: 'Bahrain', flag: '🇧🇭', currency: 'BHD', currencyName: 'Bahraini Dinar', cities: ['Manama', 'Riffa', 'Muharraq', 'Hamad Town', 'Aali', 'Isa Town', 'Sitra', 'Budaiya', 'Jidhafs', 'Al Hidd', 'Juffair', 'Hamala', 'Sahla', 'Zallaq', 'Amwaj Islands', 'Adliya', 'Saar', 'Sanad', 'Tubli', 'Janabiya', 'Seef', 'Sanabis', 'Jasra', 'Barbar', 'Diraz', 'Bani Jamra', 'Qurayya', 'Dumistan', 'Karzakan', 'Malkiya', 'Sadad', 'Shahrakkan', 'Dar Kulaib', 'Arad', 'Galali', 'Busaiteen', 'Samaheej', 'Dair'], timezone: 'Asia/Bahrain', coords: { lat: 26.2285, lon: 50.5860 } },
  { id: 'uae', name: 'UAE', flag: '🇦🇪', currency: 'AED', currencyName: 'UAE Dirham', cities: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Al Ain', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain', 'Khor Fakkan', 'Dibba Al-Hisn', 'Jumeirah', 'Al Barsha', 'Deira', 'Bur Dubai', 'Marina', 'Downtown Dubai', 'Business Bay', 'Al Qusais', 'Satwa'], timezone: 'Asia/Dubai', coords: { lat: 25.2048, lon: 55.2708 } },
  { id: 'saudi', name: 'Saudi Arabia', flag: '🇸🇦', currency: 'SAR', currencyName: 'Saudi Riyal', cities: ['Riyadh', 'Jeddah', 'Dammam', 'Mecca', 'Medina', 'Khobar', 'Tabuk', 'Buraidah', 'Abha', 'Khamis Mushait', 'Taif', 'Al Jubail', 'Al Ahsa', 'Najran', 'Jizan', 'Yanbu', 'Al Qatif', 'Dhahran', 'Al Khafji'], timezone: 'Asia/Riyadh', coords: { lat: 24.7136, lon: 46.6753 } },
  { id: 'qatar', name: 'Qatar', flag: '🇶🇦', currency: 'QAR', currencyName: 'Qatari Riyal', cities: ['Doha', 'Al Wakrah', 'Al Khor', 'Madinat ash Shamal', 'Al Rayyan', 'Umm Salal Muhammed', 'Lusail', 'Mesaieed', 'The Pearl', 'West Bay', 'Al Gharafa', 'Duhail'], timezone: 'Asia/Qatar', coords: { lat: 25.2854, lon: 51.5310 } },
  { id: 'kuwait', name: 'Kuwait', flag: '🇰🇼', currency: 'KWD', currencyName: 'Kuwaiti Dinar', cities: ['Kuwait City', 'Al Ahmadi', 'Hawalli', 'Salmiya', 'Farwaniya', 'Fahaheel', 'Jahra', 'Mubarak Al-Kabeer', 'Jabriya', 'Shamiya', 'Shuwaikh'], timezone: 'Asia/Kuwait', coords: { lat: 29.3759, lon: 47.9774 } },
  { id: 'oman', name: 'Oman', flag: '🇴🇲', currency: 'OMR', currencyName: 'Omani Rial', cities: ['Muscat', 'Salalah', 'Sohar', 'Nizwa', 'Sur', 'Ibri', 'Rustaq', 'Barka', 'Saham', 'Al Seeb', 'Bawshar', 'Muttrah', 'Al Khuwair'], timezone: 'Asia/Muscat', coords: { lat: 23.5859, lon: 58.4059 } },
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
