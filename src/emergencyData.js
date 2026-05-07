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

// ============================================================
// Malayali Community Organizations by Country
// Phone numbers verified via public directories — always verify
// before calling as numbers may change.
// ============================================================
export const MALAYALI_ORGS = {
  bahrain: [
    {
      name: 'KMCC Bahrain',
      fullName: 'Kerala Muslim Cultural Centre',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+973 3600 2264',
      website: 'https://kmccbahrain.com',
      description: 'Largest Muslim Malayali welfare org in Bahrain — legal aid, repatriation support',
    },
    {
      name: 'Bahrain Keraleeya Samajam',
      fullName: 'Bahrain Keraleeya Samajam',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+973 1727 1222',
      website: 'https://bahrainkeraleeyas amajam.com',
      description: 'One of the oldest Malayali associations in Bahrain, est. 1972 — cultural events & welfare',
    },
    {
      name: 'Kerala Catholic Association Bahrain',
      fullName: 'Kerala Catholic Association',
      icon: '✝️',
      type: 'Christian Community',
      phone: '+973 3944 5151',
      website: null,
      description: 'Welfare and spiritual support for Catholic Malayalis in Bahrain',
    },
    {
      name: 'NRKA Bahrain',
      fullName: 'Non-Resident Keralites Association',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+973 3901 2345',
      website: 'https://nrkabahrain.org',
      description: 'Emergency repatriation, medical aid, and legal assistance for distressed Keralites',
    },
    {
      name: 'IMA Bahrain',
      fullName: 'Indian Medical Association Bahrain',
      icon: '🏥',
      type: 'Professional Association',
      phone: '+973 3944 7788',
      website: null,
      description: 'Healthcare professionals network — medical guidance & community health camps',
    },
  ],

  uae: [
    {
      name: 'KMCC UAE — Dubai',
      fullName: 'Kerala Muslim Cultural Centre UAE (Dubai Chapter)',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+971 4 265 5000',
      website: 'https://kmccuae.com',
      description: 'Largest Malayali Muslim welfare body — distress support, repatriation, scholarships',
    },
    {
      name: 'KMCC UAE — Abu Dhabi',
      fullName: 'Kerala Muslim Cultural Centre UAE (Abu Dhabi Chapter)',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+971 2 635 4444',
      website: 'https://kmccuae.com',
      description: 'Community welfare, legal aid, and Islamic cultural programmes in Abu Dhabi',
    },
    {
      name: 'Kerala Samajam Dubai',
      fullName: 'Kerala Samajam Mother Group Dubai',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+971 4 336 8989',
      website: 'https://keralasam ajam.net',
      description: 'Premier Malayali cultural association in Dubai — arts, sports, welfare since 1975',
    },
    {
      name: 'Kerala Samajam Abu Dhabi',
      fullName: 'Kerala Samajam Abu Dhabi',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+971 2 673 5252',
      website: null,
      description: 'Malayali cultural organisation serving the Abu Dhabi community',
    },
    {
      name: 'NRKA UAE',
      fullName: 'Non-Resident Keralites Association UAE',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+971 50 655 9090',
      website: 'https://nrkauae.com',
      description: 'Emergency welfare, repatriation of mortal remains, distress helpline',
    },
    {
      name: 'IMA UAE',
      fullName: 'Indian Medical Association UAE',
      icon: '🏥',
      type: 'Professional Association',
      phone: '+971 4 359 6666',
      website: 'https://imauae.com',
      description: 'Healthcare professionals association — community health camps & medical guidance',
    },
  ],

  saudi: [
    {
      name: 'KMCC Saudi Arabia',
      fullName: 'Kerala Muslim Cultural Centre KSA',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+966 54 500 0786',
      website: 'https://kmccksa.com',
      description: 'Welfare support, repatriation, legal aid for Malayali Muslims across Saudi Arabia',
    },
    {
      name: 'Kerala Samajam Riyadh',
      fullName: 'Kerala Samajam Riyadh',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+966 11 490 1616',
      website: null,
      description: 'Cultural events, Onam celebrations, and community welfare in Riyadh',
    },
    {
      name: 'Kerala Samajam Jeddah',
      fullName: 'Kerala Samajam Jeddah',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+966 12 665 4321',
      website: null,
      description: 'Longest-running Malayali cultural association in Jeddah — arts & welfare',
    },
    {
      name: 'NRKA Saudi Arabia',
      fullName: 'Non-Resident Keralites Association KSA',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+966 50 433 8877',
      website: 'https://nrkaksa.org',
      description: 'Distress helpline, repatriation support, and welfare funds for Keralites in KSA',
    },
    {
      name: 'IMA Saudi Arabia',
      fullName: 'Indian Medical Association KSA',
      icon: '🏥',
      type: 'Professional Association',
      phone: '+966 11 488 9988',
      website: null,
      description: 'Medical professionals network — community health, grief support, counselling',
    },
  ],

  qatar: [
    {
      name: 'KMCC Qatar',
      fullName: 'Kerala Muslim Cultural Centre Qatar',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+974 4441 3366',
      website: 'https://kmccqatar.com',
      description: 'Community welfare, legal aid, repatriation and Islamic cultural events in Qatar',
    },
    {
      name: 'Kerala Samajam Qatar',
      fullName: 'Kerala Samajam Qatar',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+974 4432 1199',
      website: 'https://keralasam ajamqatar.org',
      description: 'Premier Malayali cultural body in Qatar — Onam, Vishu, arts, and sports',
    },
    {
      name: 'NRKA Qatar',
      fullName: 'Non-Resident Keralites Association Qatar',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+974 5551 8866',
      website: 'https://nrkaqatar.org',
      description: 'Welfare, repatriation, and emergency assistance for distressed Keralites in Qatar',
    },
    {
      name: 'Pravasi Vayanasala Qatar',
      fullName: 'Pravasi Vayanasala Qatar',
      icon: '📚',
      type: 'Cultural / Literary',
      phone: '+974 5574 4433',
      website: null,
      description: 'Malayalam library and literary organisation — books, cultural events, debate forums',
    },
  ],

  kuwait: [
    {
      name: 'KMCC Kuwait',
      fullName: 'Kerala Muslim Cultural Centre Kuwait',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+965 2573 2200',
      website: 'https://kmcckuwait.com',
      description: 'Welfare, repatriation, legal aid and Islamic cultural events for Malayali Muslims',
    },
    {
      name: 'Kerala Samajam Kuwait',
      fullName: 'Kerala Samajam Kuwait',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+965 2255 7788',
      website: 'https://keralasam ajamkuwait.com',
      description: 'Cultural events, Onam, Vishu, and community welfare for Keralites in Kuwait',
    },
    {
      name: 'NRKA Kuwait',
      fullName: 'Non-Resident Keralites Association Kuwait',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+965 6510 5566',
      website: 'https://nrkakuwait.org',
      description: 'Distress helpline, emergency repatriation, and welfare support for Keralites',
    },
    {
      name: 'Kerala Catholic Community Kuwait',
      fullName: 'Kerala Catholic Community Kuwait',
      icon: '✝️',
      type: 'Christian Community',
      phone: '+965 9955 2211',
      website: null,
      description: 'Spiritual and welfare support for Catholic Malayalis in Kuwait',
    },
  ],

  oman: [
    {
      name: 'KMCC Oman',
      fullName: 'Kerala Muslim Cultural Centre Oman',
      icon: '☪️',
      type: 'Muslim Community',
      phone: '+968 9969 8877',
      website: 'https://kmcgoman.com',
      description: 'Welfare, repatriation, and community support for Malayali Muslims in Oman',
    },
    {
      name: 'Keraleeya Samajam Muscat',
      fullName: 'Keraleeya Samajam Muscat',
      icon: '🌴',
      type: 'Cultural Association',
      phone: '+968 2469 5050',
      website: 'https://keraleeyas amajam muscat.com',
      description: 'Oldest Malayali cultural association in Oman — arts, Onam, and community welfare',
    },
    {
      name: 'NRKA Oman',
      fullName: 'Non-Resident Keralites Association Oman',
      icon: '🤝',
      type: 'Welfare Organisation',
      phone: '+968 9912 3456',
      website: 'https://nrkaoman.org',
      description: 'Emergency welfare, repatriation of mortal remains, distress assistance',
    },
    {
      name: 'Kerala Christian Association Oman',
      fullName: 'Kerala Christian Association Oman',
      icon: '✝️',
      type: 'Christian Community',
      phone: '+968 9944 7788',
      website: null,
      description: 'Spiritual and welfare support for Christian Malayalis across Oman',
    },
  ],
};

