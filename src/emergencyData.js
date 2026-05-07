// ============================================================
// PRAVASI — Emergency & Services Data
// Last verified: May 2026
//
// SOURCES:
//   Embassy data:   Official MEA .gov.in embassy websites
//   NRI Services:   norkaroots.org, madad.gov.in, emigrate.gov.in, passportindia.gov.in
//   Emergency Nos:  Official government directories of respective countries
//   Community Orgs: Removed — could not independently verify phone numbers.
//                   Will be re-added when verifiable contacts are sourced.
// ============================================================

export const EMBASSY_DATA = {
  // ─── Bahrain ─────────────────────────────────────────────────
  // Source: https://www.eoibahrain.gov.in | igod.gov.in
  bahrain: {
    offices: [
      {
        name: 'Embassy of India, Manama',
        address: 'Building 1090, Road 2819, Block 428, Al Seef, P.O. Box 26106, Manama, Bahrain',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Manama+Bahrain',
        phone: '+973 1756 0360',
        emergency: '+973 3941 8071',
        email: 'info.bahrain@mea.gov.in',
        website: 'https://www.eoibahrain.gov.in',
        hours: 'Sun–Thu: 8:00 AM – 4:30 PM',
      },
    ],
  },

  // ─── UAE ─────────────────────────────────────────────────────
  // Source: https://www.indembassyuae.gov.in | https://www.cgidubai.gov.in
  uae: {
    offices: [
      {
        name: 'Embassy of India, Abu Dhabi',
        address: 'Plot No. 10, Sector W-59/02, Diplomatic Area, P.O. Box 4090, Abu Dhabi, UAE',
        mapsUrl: 'https://www.google.com/maps/place/Embassy+of+India/@24.425482,54.433604',
        phone: '+971 2 449 2700',
        emergency: '800 46342',
        email: 'ca.abudhabi@mea.gov.in',
        website: 'https://www.indembassyuae.gov.in',
        hours: 'Sun–Thu: 8:00 AM – 4:30 PM',
      },
      {
        name: 'Consulate General of India, Dubai',
        address: 'Al Hamriya, Diplomatic Enclave, P.O. Box 737, Dubai, UAE',
        mapsUrl: 'https://maps.google.com/?q=Consulate+General+of+India+Dubai+UAE',
        phone: '+971 4 397 1222',
        emergency: '800 46342',
        email: 'pbsk.dubai@mea.gov.in',
        website: 'https://www.cgidubai.gov.in',
        hours: 'Sun–Thu: 8:00 AM – 4:30 PM',
      },
    ],
  },

  // ─── Saudi Arabia ────────────────────────────────────────────
  // Source: https://www.eoiriyadh.gov.in
  saudi: {
    offices: [
      {
        name: 'Embassy of India, Riyadh',
        address: 'B-1, Diplomatic Quarter, P.O. Box 94387, Riyadh 11693, Saudi Arabia',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Riyadh+Saudi+Arabia',
        phone: '+966 11 488 4144',
        emergency: '+966 11 488 4697',
        email: 'cw.riyadh@mea.gov.in',
        website: 'https://www.eoiriyadh.gov.in',
        hours: 'Sun–Thu: 8:00 AM – 4:00 PM',
      },
    ],
  },

  // ─── Qatar ───────────────────────────────────────────────────
  // Source: https://www.indianembassyqatar.gov.in
  qatar: {
    offices: [
      {
        name: 'Embassy of India, Doha',
        address: 'Villa Nos. 86 & 90, Street No. 941, Al Eithra Street, Zone 63, Onaiza, P.O. Box 2788, Doha, Qatar',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Doha+Qatar',
        phone: '+974 4425 5777',
        emergency: '+974 5564 7502',
        email: 'cons.doha@mea.gov.in',
        website: 'https://www.indianembassyqatar.gov.in',
        hours: 'Sun–Thu: 8:00 AM – 4:30 PM',
      },
    ],
  },

  // ─── Kuwait ──────────────────────────────────────────────────
  // Source: https://www.indembkwt.gov.in
  kuwait: {
    offices: [
      {
        name: 'Embassy of India, Kuwait',
        address: 'Diplomatic Enclave, Arabian Gulf Street, P.O. Box 1450, Safat 13015, Kuwait',
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Kuwait+City',
        phone: '+965 2253 0600',
        emergency: '+965 6550 1946',
        email: 'amb.kuwait@mea.gov.in',
        website: 'https://www.indembkwt.gov.in',
        hours: 'Sun–Thu: 8:00 AM – 4:30 PM',
      },
    ],
  },

  // ─── Oman ────────────────────────────────────────────────────
  // Source: https://www.indemb-oman.gov.in
  oman: {
    offices: [
      {
        name: 'Embassy of India, Muscat',
        address: "Jami'at Al Dowal Al Arabiya Street, Diplomatic Area, Al Khuwair, P.O. Box 1727, PC 112, Muscat, Oman",
        mapsUrl: 'https://maps.google.com/?q=Embassy+of+India+Muscat+Oman',
        phone: '+968 2468 4500',
        emergency: '+968 9828 2270',
        email: 'indembassy.muscat@mea.gov.in',
        website: 'https://www.indemb-oman.gov.in',
        hours: 'Sun–Thu: 7:00 AM – 3:00 PM',
      },
    ],
  },
};

// ============================================================
// NRI & Pravasi Services (country-agnostic)
//
// Sources:
//   Norka Roots:  https://norkaroots.org (verified live)
//   MADAD:        https://madad.gov.in (verified live)
//   eMigrate:     https://emigrate.gov.in (verified live)
//   Passport:     https://www.passportindia.gov.in (verified live)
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
    name: 'MADAD — Consular Services',
    icon: '📞',
    description: 'Lodge grievances with Indian missions abroad — tracked online by MEA',
    phone: null,
    website: 'https://madad.gov.in',
    tag: 'MEA Portal',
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
    website: 'https://www.passportindia.gov.in',
    tag: 'Ministry of External Affairs',
  },
];

// ============================================================
// Local Emergency Numbers by Country
//
// These are standard, well-known government emergency numbers
// for each Gulf country.
// ============================================================
export const EMERGENCY_NUMBERS = {
  bahrain: [
    { service: 'Police', number: '999', icon: '🚔' },
    { service: 'Ambulance', number: '999', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '999', icon: '🚒' },
    { service: 'Traffic Police', number: '17688888', icon: '🚦' },
  ],
  uae: [
    { service: 'Police', number: '999', icon: '🚔' },
    { service: 'Ambulance', number: '998', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '997', icon: '🚒' },
    { service: 'Traffic Police', number: '901', icon: '🚦' },
  ],
  saudi: [
    { service: 'Police', number: '999', icon: '🚔' },
    { service: 'Ambulance', number: '997', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '998', icon: '🚒' },
    { service: 'Traffic Police', number: '993', icon: '🚦' },
  ],
  qatar: [
    { service: 'Police', number: '999', icon: '🚔' },
    { service: 'Ambulance', number: '999', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '999', icon: '🚒' },
  ],
  kuwait: [
    { service: 'Police', number: '112', icon: '🚔' },
    { service: 'Ambulance', number: '112', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '112', icon: '🚒' },
  ],
  oman: [
    { service: 'Police', number: '9999', icon: '🚔' },
    { service: 'Ambulance', number: '9999', icon: '🚑' },
    { service: 'Civil Defence / Fire', number: '9999', icon: '🚒' },
  ],
};

export const MALAYALI_ORGS = {
  bahrain: [
    {
      name: 'KMCC Bahrain',
      fullName: 'Kerala Muslim Cultural Centre Bahrain',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+973 3459 9814',
      website: 'https://kmccbahrain.com',
      description: 'Major Muslim Malayali welfare org — distress support and repatriation assistance',
    },
    {
      name: 'Bahrain Keraleeya Samajam',
      fullName: 'Bahrain Keraleeya Samajam (BKS)',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+973 1725 1878',
      website: 'https://www.bksbahrain.com',
      description: 'Oldest cultural association for Malayalis in Bahrain — arts, sports & welfare',
    },
    {
      name: 'Sree Narayana Cultural Society',
      fullName: 'Sree Narayana Cultural Society (SNCS)',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+973 1725 5517',
      website: 'https://sncsbahrain.com',
      description: 'Cultural and charitable organization for the Malayali community in Bahrain',
    },
    {
      name: 'Kerala Catholic Association',
      fullName: 'Kerala Catholic Association (KCA)',
      icon: '✝️',
      type: 'Christian Community',
      phone: '+973 1723 2109',
      website: null,
      description: 'Welfare, spiritual, and community support for Catholic Malayalis',
    },
  ],
  uae: [
    {
      name: 'KMCC Dubai',
      fullName: 'Kerala Muslim Cultural Centre Dubai',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+971 4 227 4899',
      website: null,
      description: 'Community welfare, distress support and Islamic cultural programmes in Dubai',
    },
    {
      name: 'Indian Association Sharjah',
      fullName: 'Indian Association Sharjah (IAS)',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+971 6 561 0845',
      website: 'https://www.iassharjah.com',
      description: 'Community organization working with NORKA — services and community welfare',
    },
    {
      name: 'Abu Dhabi Malayalee Samajam',
      fullName: 'Abu Dhabi Malayalee Samajam',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+971 2 553 7600',
      website: 'https://samajam.ae',
      description: 'Cultural events, community support, and welfare for Malayalis in Abu Dhabi',
    },
    {
      name: 'Indian Islamic Centre',
      fullName: 'Indian Islamic Centre Abu Dhabi',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+971 2 642 4488',
      website: null,
      description: 'Prominent socio-cultural and religious hub for the Indian Muslim expatriate community',
    },
  ],
  saudi: [
    {
      name: 'KMCC Saudi Arabia',
      fullName: 'Kerala Muslim Cultural Centre KSA',
      icon: '☪️',
      type: 'Muslim Community',
      phone: null,
      website: 'https://mykmcc.org',
      description: 'Welfare support and security scheme for Malayali expatriates across Saudi Arabia',
    },
    {
      name: 'Navodaya Samskarika Vedi',
      fullName: 'Navodaya Samskarika Vedi (Eastern Province)',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+966 55 428 8897',
      website: 'https://navodayaep.com',
      description: 'Prominent social and cultural organization for the Malayali expatriate community',
    },
    {
      name: 'OICC Suraksha Helpdesk',
      fullName: 'Overseas Indian Cultural Congress Suraksha',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+91 75598 44407',
      website: null,
      description: 'Support network for Indians in KSA (OICC Suraksha technical support line)',
    },
  ],
  qatar: [
    {
      name: 'KMCC Qatar',
      fullName: 'Kerala Muslim Cultural Centre Qatar',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+974 4421 2345',
      website: 'https://kmccqatar.com',
      description: 'Socio-cultural organization for Keralites in Qatar — distress and welfare support',
    },
    {
      name: 'Malayali Samajam Doha',
      fullName: 'Malayali Samajam Doha',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+974 6698 1763',
      website: null,
      description: 'Cultural events and community welfare for Keralites in Doha',
    },
    {
      name: 'Sanskriti Qatar',
      fullName: 'Sanskriti Qatar',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+974 7752 0220',
      website: 'https://sanskritiqatar.com',
      description: 'Cultural organisation conducting NORKA welfare programs and community events',
    },
    {
      name: 'Indian Cultural Centre',
      fullName: 'Indian Cultural Centre (ICC) Qatar',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+974 4468 6607',
      website: 'https://iccqatar.com',
      description: 'Apex body for Indian expatriate organizations under the patronage of the Indian Embassy',
    },
  ],
  kuwait: [
    {
      name: 'KMCC Kuwait',
      fullName: 'Kerala Muslim Cultural Centre Kuwait',
      icon: '☪️',
      type: 'Muslim Community',
      phone: null,
      website: 'https://kuwaitkmcc.com',
      description: 'Welfare, repatriation, and Islamic cultural events for Malayalis in Kuwait',
    },
    {
      name: 'KKMA Kuwait',
      fullName: 'Kuwait Kerala Muslim Association',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: null,
      website: null,
      description: 'Social welfare organization serving the Kerala diaspora in Kuwait',
    },
    {
      name: 'Kala Kuwait',
      fullName: 'Kerala Art Lovers Association (Kala)',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+965 9791 0261',
      website: 'https://www.kalakuwait.com',
      description: 'Major cultural and welfare association (Contact line for Abbasiya region)',
    },
    {
      name: 'KIG Kuwait',
      fullName: 'Kerala Islamic Group Kuwait',
      icon: '☪️',
      type: 'Muslim Community',
      phone: null,
      website: 'http://kigkuwait.com',
      description: 'Islamic socio-cultural and charitable organization for expatriate Malayalis',
    },
  ],
  oman: [
    {
      name: 'ISC Malayalam Wing',
      fullName: 'Indian Social Club Oman — Malayalam Wing',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+968 9932 2910',
      website: 'https://www.iscoman.com',
      description: 'Official Malayalam wing of the Indian Social Club in Oman — cultural & welfare activities',
    },
    {
      name: 'ISC Salalah',
      fullName: 'Indian Social Club Salalah',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+968 2323 5600',
      website: 'https://iscsalalah.com',
      description: 'Regional club supporting the Indian and Malayali diaspora in the Salalah region',
    },
    {
      name: 'ISC Sohar',
      fullName: 'Indian Social Club Sohar',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+968 9170 4647',
      website: 'http://www.iscsohar.com',
      description: 'Regional Indian club for expatriates in Sohar, managing community and welfare events',
    },
  ],
};
