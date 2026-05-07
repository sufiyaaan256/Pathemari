export const TRANSLATIONS = {
  en: {
    // Header
    'header.title': 'Pathemari',
    'header.kerala': 'Kerala',

    // Rate Card
    'rate.title': 'Remittance Exchange Rates',
    'rate.current': 'Current Rate',
    'rate.currency': 'Currency',
    'rate.amount': 'Amount',
    'rate.updated': 'Updated just now',
    'rate.send': 'Send Money',

    // Weather
    'weather.title': 'Weather & Environment',
    'weather.humidity': 'Humidity',
    'weather.wind': 'Wind',
    'weather.pressure': 'Pressure',

    // Gold Rate
    'gold.title': 'Gold Rate',
    'gold.22k': '22K Gold',
    'gold.24k': '24K Gold',
    'gold.gram': 'Per Gram',
    'gold.updated': 'Updated live',

    // Live News
    'news.title': 'Malayalam News Updates',
    'news.readMore': 'Read full story on',

    // Calendar
    'calendar.title': 'Cultural Pulse',
    'calendar.today': 'Today',
    'calendar.gregorian': 'Gregorian',
    'calendar.hijri': 'Hijri',
    'calendar.malayalam': 'Malayalam Calendar',
    'calendar.nextHoliday': 'Next Holiday',
    'calendar.daysAway': 'Days Away',

    // Emergency
    'emergency.title': 'Emergency & Services',
    'emergency.subtitle': 'Indian community resources',
    'emergency.tab.embassy': 'Embassy',
    'emergency.tab.nri': 'NRI Services',
    'emergency.tab.orgs': 'Community Orgs',
    'emergency.tab.local': 'Local Emergency',
    'emergency.hours': 'Hours',

    // Footer
    'footer.title': 'Pathemari',
    'footer.subtitle': 'Gulf Malayali Pulse',
    'footer.built': 'Built for the Pravasi community.',
    'footer.rights': 'All rights reserved.',
  },
  ml: {
    // Header
    'header.title': 'പത്തേമാരി',
    'header.kerala': 'കേരളം',

    // Rate Card
    'rate.title': 'വിനിമയ നിരക്കുകൾ',
    'rate.current': 'ഇന്നത്തെ നിരക്ക്',
    'rate.currency': 'കറൻസി',
    'rate.amount': 'തുക',
    'rate.updated': 'പുതുക്കിയത്',
    'rate.send': 'പണം അയക്കുക',

    // Weather
    'weather.title': 'കാലാവസ്ഥ',
    'weather.humidity': 'ഈർപ്പം',
    'weather.wind': 'കാറ്റ്',
    'weather.pressure': 'മർദ്ദം',

    // Gold Rate
    'gold.title': 'സ്വർണ്ണ വില',
    'gold.22k': '22K സ്വർണ്ണം',
    'gold.24k': '24K സ്വർണ്ണം',
    'gold.gram': 'ഗ്രാമിന്',
    'gold.updated': 'തത്സമയം',

    // Live News
    'news.title': 'പ്രധാന വാർത്തകൾ',
    'news.readMore': 'കൂടുതൽ വായിക്കാൻ',

    // Calendar
    'calendar.title': 'തിയ്യതിയും സമയവും',
    'calendar.today': 'ഇന്ന്',
    'calendar.gregorian': 'ഇംഗ്ലീഷ്',
    'calendar.hijri': 'ഹിജ്റ',
    'calendar.malayalam': 'മലയാളം കലണ്ടർ',
    'calendar.nextHoliday': 'അടുത്ത അവധി',
    'calendar.daysAway': 'ദിവസങ്ങൾ',

    // Emergency
    'emergency.title': 'അടിയന്തര സേവനങ്ങൾ',
    'emergency.subtitle': 'പ്രവാസി കൂട്ടായ്മകൾ',
    'emergency.tab.embassy': 'എംബസി',
    'emergency.tab.nri': 'നോർക്ക സേവനങ്ങൾ',
    'emergency.tab.orgs': 'കൂട്ടായ്മകൾ',
    'emergency.tab.local': 'ലോക്കൽ എമർജൻസി',
    'emergency.hours': 'സമയം',

    // Footer
    'footer.title': 'പത്തേമാരി',
    'footer.subtitle': 'ഗൾഫ് മലയാളി ഡാഷ്ബോർഡ്',
    'footer.built': 'പ്രവാസി സമൂഹത്തിനായി നിർമ്മിച്ചത്.',
    'footer.rights': 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
  }
};

export const t = (key, lang = 'en') => {
  return TRANSLATIONS[lang]?.[key] || TRANSLATIONS['en'][key] || key;
};
