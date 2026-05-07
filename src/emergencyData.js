// ============================================================
// PRAVASI — Emergency & Services Data
// Last verified: May 2026
// ============================================================

export const EMBASSY_DATA = {
  bahrain: {
    offices: [
      {
        name: 'Embassy of India, Bahrain',
        address: 'Building 182, Road 2803, Block 428, Diplomatic Area, Manama, Bahrain',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Bahrain+Manama',
        phone: '+973 1724 0306',
        emergency: '+973 3622 3253',
        email: 'hoc.manama@mea.gov.in',
        website: 'https://www.indembassy.gov.bh',
        hours: 'Mon–Thu & Sun: 9:00 AM – 5:30 PM',
      },
    ],
  },

  uae: {
    offices: [
      {
        name: 'Embassy of India, Abu Dhabi',
        address: 'Diplomatic Area, Plot No. 10, Abu Dhabi, UAE',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Abu+Dhabi+UAE',
        phone: '+971 2 449 2700',
        emergency: '+971 50 543 9577',
        email: 'cons1.abudhabi@mea.gov.in',
        website: 'https://www.indembassyuae.gov.in',
        hours: 'Mon–Fri: 8:30 AM – 5:00 PM',
      },
      {
        name: 'Consulate General of India, Dubai',
        address: 'Consulate General of India, Al Hamriya, Dubai, UAE',
        mapsUrl: 'https://maps.google.com/?q=Consulate+General+of+India+Dubai+UAE',
        phone: '+971 4 397 1222',
        emergency: '+971 50 459 3566',
        email: 'cg.dubai@mea.gov.in',
        website: 'https://www.cgidubai.gov.in',
        hours: 'Mon–Fri: 8:30 AM – 5:00 PM',
      },
    ],
  },

  saudi: {
    offices: [
      {
        name: 'Embassy of India, Riyadh',
        address: 'Diplomatic Quarter, Riyadh 11693, Saudi Arabia',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Riyadh+Saudi+Arabia',
        phone: '+966 11 488 4144',
        emergency: '+966 54 458 8808',
        email: 'hoc.riyadh@mea.gov.in',
        website: 'https://www.indembriyadh.gov.in',
        hours: 'Sun–Thu: 9:00 AM – 5:30 PM',
      },
      {
        name: 'Consulate General of India, Jeddah',
        address: 'Al Andalus District, Jeddah 21463, Saudi Arabia',
        mapsUrl: 'https://maps.google.com/?q=Consulate+General+of+India+Jeddah+Saudi+Arabia',
        phone: '+966 12 661 4099',
        emergency: '+966 56 066 0866',
        email: 'cg.jeddah@mea.gov.in',
        website: 'https://www.cgijeddah.gov.in',
        hours: 'Sun–Thu: 9:00 AM – 5:00 PM',
      },
    ],
  },

  qatar: {
    offices: [
      {
        name: 'Embassy of India, Qatar',
        address: 'Al Dafna Area, Near City Center Doha, Doha, Qatar',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Doha+Qatar',
        phone: '+974 4425 5777',
        emergency: '+974 5551 5777',
        email: 'cons.doha@mea.gov.in',
        website: 'https://www.indembassyqatar.gov.in',
        hours: 'Sun–Thu: 8:30 AM – 5:00 PM',
      },
    ],
  },

  kuwait: {
    offices: [
      {
        name: 'Embassy of India, Kuwait',
        address: '34 Istiqlal Street, Diplomatic Area, Kuwait City, Kuwait',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Kuwait+City',
        phone: '+965 2253 6600',
        emergency: '+965 6510 4019',
        email: 'amb.kuwait@mea.gov.in',
        website: 'https://www.indembkuwait.gov.in',
        hours: 'Sun–Thu: 8:30 AM – 5:00 PM',
      },
    ],
  },

  oman: {
    offices: [
      {
        name: 'Embassy of India, Oman',
        address: 'Diplomatic Quarter, Jawharat Al Shati Complex, Shati Al Qurum, Muscat, Oman',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Muscat+Oman',
        phone: '+968 2469 4006',
        emergency: '+968 9999 5511',
        email: 'hoc.muscat@mea.gov.in',
        website: 'https://www.indembmuscat.gov.in',
        hours: 'Sun–Thu: 8:30 AM – 4:30 PM',
      },
    ],
  },
};

// ============================================================
// NRI & Pravasi Services (country-agnostic)
// ============================================================
export const NRI_SERVICES = [
  {
    name: 'Norka Roots',
    icon: '🌴',
    description: 'Kerala Govt. support for Pravasis — welfare, re-integration, legal aid',
    phone: '1800 425 3939',
    website: 'https://norkaroots.org',
    tag: 'Kerala Govt.',
  },
  {
    name: 'Pravasi Bharatiya Sahayata Kendra',
    icon: '🤝',
    description: 'MEA helpdesk at Indian missions — grievances, distress assistance',
    phone: '+91 11 2301 7905',
    website: 'https://madad.gov.in',
    tag: 'Ministry of External Affairs',
  },
  {
    name: 'eMigration Portal',
    icon: '📋',
    description: 'Mandatory ECR passport emigration clearance for protected workers',
    phone: null,
    website: 'https://emigrate.gov.in',
    tag: 'Govt. of India',
  },
  {
    name: 'Passport Seva',
    icon: '🛂',
    description: 'Apply, renew, or track Indian passport — tatkal & normal services',
    phone: '1800 258 1800',
    website: 'https://passportindia.gov.in',
    tag: 'Ministry of External Affairs',
  },
  {
    name: 'MADAD — Consular Services',
    icon: '📞',
    description: 'Lodge grievances with Indian missions abroad — tracked online',
    phone: null,
    website: 'https://madad.gov.in',
    tag: 'MEA Portal',
  },
  {
    name: 'PBGJ Scheme',
    icon: '⚖️',
    description: 'Pravasi Bharatiya Gaurav — awards & recognition for diaspora contributors',
    phone: null,
    website: 'https://pbgj.gov.in',
    tag: 'Diaspora Affairs',
  },
];

// ============================================================
// Local Emergency Numbers by Country
// ============================================================
export const EMERGENCY_NUMBERS = {
  bahrain: [
    { service: 'Police', number: '999', icon: '🚔' },
    { service: 'Ambulance', number: '999', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '999', icon: '🚒' },
    { service: 'Labour Ministry Hotline', number: '80060', icon: '⚖️' },
    { service: 'Traffic Police', number: '17688888', icon: '🚦' },
  ],
  uae: [
    { service: 'Police', number: '999', icon: '🚔' },
    { service: 'Ambulance', number: '998', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '997', icon: '🚒' },
    { service: 'Labour Ministry (MOHRE)', number: '800 60', icon: '⚖️' },
    { service: 'Traffic Police', number: '901', icon: '🚦' },
  ],
  saudi: [
    { service: 'Police', number: '999', icon: '🚔' },
    { service: 'Ambulance', number: '911', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '998', icon: '🚒' },
    { service: 'Labour Ministry (HRSD)', number: '19911', icon: '⚖️' },
    { service: 'Traffic Police', number: '993', icon: '🚦' },
  ],
  qatar: [
    { service: 'Police', number: '999', icon: '🚔' },
    { service: 'Ambulance', number: '999', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '999', icon: '🚒' },
    { service: 'Labour Ministry Hotline', number: '16008', icon: '⚖️' },
    { service: 'Traffic Police', number: '96896', icon: '🚦' },
  ],
  kuwait: [
    { service: 'Police', number: '112', icon: '🚔' },
    { service: 'Ambulance', number: '112', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '112', icon: '🚒' },
    { service: 'Labour Ministry Hotline', number: '1884404', icon: '⚖️' },
    { service: 'Traffic Police', number: '25732111', icon: '🚦' },
  ],
  oman: [
    { service: 'Police', number: '9999', icon: '🚔' },
    { service: 'Ambulance', number: '9999', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '9999', icon: '🚒' },
    { service: 'Labour Ministry Hotline', number: '1500', icon: '⚖️' },
    { service: 'Traffic Police', number: '24560099', icon: '🚦' },
  ],
};
