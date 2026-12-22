/* ==========================================================================
   Luensort — Sample Data & Constants (Demo Only, No Backend)
   ========================================================================== */

(function (global) {
  'use strict';

  const COUNTRIES = [
    'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda',
    'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain',
    'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan',
    'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria',
    'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia', 'Cameroon', 'Canada',
    'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros',
    'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czechia',
    'Democratic Republic of the Congo', 'Denmark', 'Djibouti', 'Dominica',
    'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea',
    'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France',
    'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada',
    'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary',
    'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy',
    'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kuwait',
    'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya',
    'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia',
    'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius',
    'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco',
    'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand',
    'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman',
    'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru',
    'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda',
    'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines',
    'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia',
    'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia',
    'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain',
    'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan',
    'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga',
    'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda',
    'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay',
    'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia',
    'Zimbabwe'
  ];

  const CATEGORIES = [
    {
      id: 'Waste Management and Recycling',
      shortName: 'Waste & Recycling',
      description: 'Smart sorting, composting, upcycling, and zero-waste collection systems.',
      isEcoDefault: true,
      icon: '<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.8 1.8 0 0 0 0-1.78l-2.16-3.73"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>',
      keywords: [
        'waste', 'trash', 'garbage', 'bin', 'recycl', 'compost', 'plastic', 'landfill',
        'scrap', 'sorting', 'optical sorter', 'biodegradable', 'sludge', 'e-waste',
        'packaging', 'circular', 'incinerat', 'pyrolysis', 'upcycl', 'sanitation bin',
        'organic waste', 'litter', 'scrap metal', 'municipal waste', 'enzyme'
      ]
    },
    {
      id: 'Clean Energy',
      shortName: 'Clean Energy',
      description: 'Solar, wind, micro-grids, storage, and low-emission power generation.',
      isEcoDefault: true,
      icon: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
      keywords: [
        'solar', 'wind', 'turbine', 'battery', 'energy', 'renewable', 'thermal', 'grid',
        'hydrogen', 'fuel cell', 'photovoltaic', 'pv', 'hydro', 'geothermal', 'power',
        'inverter', 'biomass', 'microgrid', 'charging', 'watt', 'kwh', 'clean power'
      ]
    },
    {
      id: 'Water and Sanitation',
      shortName: 'Water & Sanitation',
      description: 'Greywater recovery, filtration, desalination, and clean urban water.',
      isEcoDefault: true,
      icon: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
      keywords: [
        'water', 'greywater', 'wastewater', 'filter', 'filtration', 'membrane', 'sewage',
        'desalination', 'purif', 'rainwater', 'drain', 'sanitation', 'aquifer', 'toilet',
        'clean water', 'reverse osmosis', 'uv steril', 'pipe leak', 'hydration', 'ceramic'
      ]
    },
    {
      id: 'Smart Cities and Transport',
      shortName: 'Smart Cities',
      description: 'Mobility, urban sensors, sustainable transit, and smart infrastructure.',
      isEcoDefault: true,
      icon: '<rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="9" width="7" height="12" rx="1"/><path d="M6.5 7h.01M6.5 11h.01M6.5 15h.01M17.5 13h.01M17.5 17h.01"/>',
      keywords: [
        'city', 'cities', 'urban', 'transport', 'traffic', 'transit', 'bus', 'rail',
        'bike', 'bicycle', 'ev', 'electric vehicle', 'crosswalk', 'parking', 'street',
        'streetlight', 'road', 'pavement', 'bridge', 'pedestrian', 'mobility', 'scooter',
        'piezoelectric', 'infrastructure', 'building', 'hvac'
      ]
    },
    {
      id: 'Healthcare',
      shortName: 'Healthcare',
      description: 'Medical devices, diagnostics, patient monitoring, and public health tech.',
      isEcoDefault: false,
      icon: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
      keywords: [
        'health', 'medical', 'patient', 'hospital', 'clinic', 'diagnostic', 'sensor patch',
        'spirometry', 'lung', 'heart', 'ecg', 'blood', 'prosthetic', 'vaccine', 'therapy',
        'surgical', 'wearable', 'biomedical', 'medicine', 'drug', 'respiratory', 'dental'
      ]
    },
    {
      id: 'Agriculture and Food',
      shortName: 'Agriculture & Food',
      description: 'Precision irrigation, soil health, food preservation, and urban farming.',
      isEcoDefault: true,
      icon: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
      keywords: [
        'agri', 'farm', 'crop', 'soil', 'irrigation', 'moisture', 'seed', 'fertilizer',
        'food', 'harvest', 'greenhouse', 'hydroponic', 'aquaponic', 'livestock', 'pest',
        'grain', 'spoilage', 'cold chain', 'plant', 'orchard', 'valve'
      ]
    },
    {
      id: 'Software and AI',
      shortName: 'Software & AI',
      description: 'Machine learning, edge computing, optimization engines, and digital tools.',
      isEcoDefault: false,
      icon: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
      keywords: [
        'software', 'ai', 'artificial intelligence', 'machine learning', 'algorithm',
        'model', 'neural', 'data', 'cloud', 'api', 'app', 'platform', 'edge', 'vision',
        'computer vision', 'fleet route', 'optimizer', 'blockchain', 'cyber', 'saas',
        'analytics', 'prediction', 'automation'
      ]
    },
    {
      id: 'Other',
      shortName: 'Other',
      description: 'Novel cross-disciplinary ideas that do not fit the categories above.',
      isEcoDefault: false,
      icon: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
      keywords: []
    }
  ];

  const FEES = {
    standardSaleRate: 0.05,       // 5%
    greenSaleRate: 0.025,         // 2.5% (halved for green patents)
    standardRoyaltyRate: 0.02,    // 2% for 2 years
    greenRoyaltyRate: 0.01,       // 1% for 2 years (halved for green patents)
    royaltyYears: 2
  };

  const PRICING_PLANS = {
    inventor: [
      {
        id: 'inv-free',
        name: 'Starter',
        price: '$0',
        period: 'Free forever',
        description: 'Everything an independent inventor needs to list ideas and connect with buyers.',
        features: [
          'List up to 3 active patents',
          'Smart keyword category suggestions',
          'Demo Verified trust badge after ID check',
          'Standard 5% sale fee (2.5% for green patents)',
          '2% licence royalty for 2 years (1% green)'
        ],
        cta: 'Start Free',
        featured: false
      },
      {
        id: 'inv-pro',
        name: 'Pro Inventor',
        price: '$29',
        period: '/month',
        description: 'Built for prolific inventors, labs, and green-tech studios managing portfolios.',
        features: [
          'Unlimited active patent listings',
          'Featured placement in Top Inventors & Browse',
          'NDA template & multi-buyer deal tracking',
          '50% fee discount automatically applied to green patents',
          'Priority demo verification review'
        ],
        cta: 'Choose $29/mo',
        featured: true
      }
    ],
    buyer: [
      {
        id: 'buy-basic',
        name: 'Explorer',
        price: '$49',
        period: '/month',
        description: 'For entrepreneurs and startups sourcing their next breakthrough patent.',
        features: [
          'Save patents & track deal progress',
          'Request access & unlock NDA-protected contact details',
          'Full 5-step Demo Escrow & Transfer room',
          'Standard 5% sale fee (2.5% for green patents)',
          '2% licence royalty for 2 years (1% green)'
        ],
        cta: 'Choose $49/mo',
        featured: false
      },
      {
        id: 'buy-enterprise',
        name: 'Enterprise',
        price: '$499',
        period: '/month',
        description: 'For municipalities, waste utilities, and R&D teams acquiring IP at scale.',
        features: [
          'Unlimited NDA requests & active deal rooms',
          'Direct green-tech portfolio filtering & alerts',
          'Dedicated Demo IP review workspace',
          'Halved fees on all verified green patents',
          'Priority transfer & ownership documentation'
        ],
        cta: 'Choose $499/mo',
        featured: true
      }
    ]
  };

  const DEAL_STEPS = [
    {
      key: 'NDA',
      label: 'NDA',
      hint: 'Review and sign the Demo Non-Disclosure Agreement. The other party’s contact details stay hidden until the NDA is accepted.'
    },
    {
      key: 'Review',
      label: 'Review',
      hint: 'Both sides review technical claims, intended uses, and green-tech verification status now that contact details are unlocked.'
    },
    {
      key: 'Agreement',
      label: 'Agreement',
      hint: 'Confirm deal terms, total price, and platform fees (halved automatically for green patents).'
    },
    {
      key: 'Escrow',
      label: 'Escrow',
      hint: 'Demo Escrow only — do not enter real card details. Trigger a simulated escrow deposit (or test failures using the Simulate Failure switch).'
    },
    {
      key: 'Transfer',
      label: 'Transfer',
      hint: 'Complete the Demo Transfer. For a sale, the buyer becomes the new holder and the inventor stays credited as “Invented by”.'
    }
  ];

  // Sample SVG ID card data URI (fictional DEMO SPECIMEN, never a real ID)
  const SAMPLE_ID_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="440" height="270" viewBox="0 0 440 270">',
    '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">',
    '<stop offset="0%" stop-color="#0f2544"/><stop offset="100%" stop-color="#1e4976"/></linearGradient></defs>',
    '<rect width="440" height="270" rx="18" fill="url(#bg)"/>',
    '<rect x="14" y="14" width="412" height="242" rx="12" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>',
    '<rect x="30" y="30" width="380" height="36" rx="6" fill="rgba(22,163,74,0.28)"/>',
    '<text x="46" y="53" font-family="Arial,sans-serif" font-size="14" font-weight="bold" fill="#86efac" letter-spacing="1.5">DEMO SPECIMEN — NOT A REAL ID</text>',
    '<rect x="32" y="88" width="96" height="118" rx="10" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)"/>',
    '<circle cx="80" cy="132" r="22" fill="rgba(255,255,255,0.4)"/>',
    '<path d="M46 196c4-24 22-34 34-34s30 10 34 34" fill="rgba(255,255,255,0.4)"/>',
    '<text x="150" y="108" font-family="Arial,sans-serif" font-size="11" fill="#93c5fd">FULL NAME</text>',
    '<text x="150" y="128" font-family="Arial,sans-serif" font-size="18" font-weight="bold" fill="#ffffff">ALEX SAMPLE</text>',
    '<text x="150" y="156" font-family="Arial,sans-serif" font-size="11" fill="#93c5fd">COUNTRY / TYPE</text>',
    '<text x="150" y="176" font-family="Arial,sans-serif" font-size="15" font-weight="bold" fill="#e2e8f0">DEMO REPUBLIC · NATIONAL ID</text>',
    '<text x="150" y="204" font-family="Arial,sans-serif" font-size="11" fill="#93c5fd">SAMPLE NUMBER (FAKE)</text>',
    '<text x="150" y="222" font-family="monospace" font-size="15" fill="#fde68a">DM-0000-SAMPLE-99</text>',
    '<text x="220" y="246" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="rgba(255,255,255,0.45)" letter-spacing="3">FOR DEMO TESTING ONLY</text>',
    '<text x="220" y="150" text-anchor="middle" transform="rotate(-18 220 150)" font-family="Arial,sans-serif" font-size="40" font-weight="bold" fill="rgba(255,255,255,0.10)" letter-spacing="8">SAMPLE</text>',
    '</svg>'
  ].join('');

  const SAMPLE_ID_DATA_URI = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SAMPLE_ID_SVG);

  // Sample users: 5 inventors from different countries + 1 demo buyer
  const INITIAL_USERS = [
    {
      id: 'inv-1',
      name: 'Dr. Maya Patel',
      email: 'maya.patel@demo.luensort.example',
      phone: '+91 98200 01420 (Demo)',
      country: 'India',
      role: 'inventor',
      verificationStatus: 'Demo Verified',
      joinedDate: '2023-08-15',
      plan: '$29/month',
      bio: 'Environmental engineer specializing in AI-assisted municipal waste sorting and affordable diagnostics.'
    },
    {
      id: 'inv-2',
      name: 'Lukas Lindqvist',
      email: 'lukas.lindqvist@demo.luensort.example',
      phone: '+46 70 010 8821 (Demo)',
      country: 'Sweden',
      role: 'inventor',
      verificationStatus: 'Demo Verified',
      joinedDate: '2024-01-10',
      plan: '$29/month',
      bio: 'Nordic urban systems inventor focused on compact wind harvesters and energy-positive street infrastructure.'
    },
    {
      id: 'inv-3',
      name: 'Amara Okafor',
      email: 'amara.okafor@demo.luensort.example',
      phone: '+234 803 010 4412 (Demo)',
      country: 'Nigeria',
      role: 'inventor',
      verificationStatus: 'Demo Verified',
      joinedDate: '2024-05-22',
      plan: 'Free',
      bio: 'Cleantech researcher developing decentralized organic composting and low-energy ceramic water filtration.'
    },
    {
      id: 'inv-4',
      name: 'Kenji Takahashi',
      email: 'kenji.takahashi@demo.luensort.example',
      phone: '+81 90 0102 3344 (Demo)',
      country: 'Japan',
      role: 'inventor',
      verificationStatus: 'Demo Verified',
      joinedDate: '2024-09-04',
      plan: 'Free',
      bio: 'Applied physicist building solar roof tile matrices and low-emission fleet routing algorithms.'
    },
    {
      id: 'inv-5',
      name: 'Sofia Morales',
      email: 'sofia.morales@demo.luensort.example',
      phone: '+55 11 90010 7788 (Demo)',
      country: 'Brazil',
      role: 'inventor',
      verificationStatus: 'Demo Verified',
      joinedDate: '2025-02-18',
      plan: 'Free',
      bio: 'Materials designer creating modular construction blocks from reclaimed plastic and passive farm irrigation.'
    },
    {
      id: 'buyer-1',
      name: 'Marcus Weber',
      email: 'marcus.weber@demo.luensort.example',
      phone: '+49 170 010 5590 (Demo)',
      country: 'Germany',
      role: 'buyer',
      verificationStatus: 'Demo Verified',
      joinedDate: '2024-06-11',
      plan: '$49/month',
      bio: 'Managing director at a European circular-city venture fund scouting practical waste and clean energy IP.'
    }
  ];

  // Exactly 10 fictional patents listed on the marketplace
  // Distribution: Waste & Recycling (3), Clean Energy (2), Water (1), Smart Cities (1),
  //               Healthcare (1), Agriculture (1), Software & AI (1), Other (0 — empty demo!)
  const INITIAL_PATENTS = [
    {
      id: 'pat-1',
      title: 'Smart Bin Optical Waste Sorter',
      category: 'Waste Management and Recycling',
      isGreen: true,
      price: 45000,
      licensePrice: 8000,
      status: 'Available',
      inventorId: 'inv-1',
      holderId: 'inv-1',
      patentNumber: 'DEMO-IN-2024-0814',
      filedDate: '2024-11-02',
      summary: 'Compact lid-mounted optical sorter that separates PET bottles, aluminum cans, and organic waste at public collection points with 94% accuracy.',
      description: 'Public bins suffer from high contamination rates, pushing recyclables into landfills. This patent combines a low-power multispectral LED ring, a tiny angled deflector gate, and an on-device classification loop powered by a rechargeable strip. It retrofits inside standard 120L municipal bins in under ten minutes with no cloud connection required.',
      uses: [
        'Airports, train stations, and university campuses cutting recycling contamination',
        'Municipal street-corner smart bins reducing manual sorting labor',
        'Commercial office parks meeting zero-waste-to-landfill targets'
      ],
      reported: false,
      reportReason: ''
    },
    {
      id: 'pat-2',
      title: 'Bio-Enzyme Rapid Compost Reactor',
      category: 'Waste Management and Recycling',
      isGreen: true,
      price: 62000,
      licensePrice: 11000,
      status: 'Available',
      inventorId: 'inv-3',
      holderId: 'inv-3',
      patentNumber: 'DEMO-NG-2025-0192',
      filedDate: '2025-01-19',
      summary: 'Odor-sealed aerobic drum using a thermophilic bio-enzyme blend to convert market and kitchen waste into nutrient-rich compost in 36 hours.',
      description: 'Designed for dense urban neighborhoods where space and odor block composting. The insulated chamber pairs passive chimney aeration with a self-dosing enzyme cartridge that breaks down starches, citrus peels, and fibrous scraps rapidly while keeping internal temperatures high enough to neutralize pathogens.',
      uses: [
        'Food markets and grocery chains processing daily produce trimmings on site',
        'Apartment complexes diverting organic waste from municipal trucks',
        'City parks turning leaf and grass clippings into fertilizer'
      ],
      reported: false,
      reportReason: ''
    },
    {
      id: 'pat-3',
      title: 'Recycled Plastic Interlocking Road Bricks',
      category: 'Waste Management and Recycling',
      isGreen: true,
      price: 38000,
      licensePrice: 6500,
      status: 'Available',
      inventorId: 'inv-5',
      holderId: 'inv-5',
      patentNumber: 'DEMO-BR-2025-0307',
      filedDate: '2025-02-28',
      summary: 'Compression-molded interlocking pavers made from 82% shredded mixed urban plastic waste and mineral aggregate with built-in storm drainage channels.',
      description: 'Mixed low-value plastics often bypass traditional recycling plants. This mold geometry locks non-sorted polyethylene and polypropylene flakes with quarry dust under controlled pressure, producing high-load pavers that resist cracking and let rainwater seep directly into subsoil beds to reduce urban flooding.',
      uses: [
        'Pedestrian walkways, bike lanes, and neighborhood courtyards',
        'Permeable parking bays reducing storm-drain overflow',
        'Low-cost rural access roads built by local municipal crews'
      ],
      reported: false,
      reportReason: ''
    },
    {
      id: 'pat-4',
      title: 'Foldable Balcony Micro-Wind Turbine',
      category: 'Clean Energy',
      isGreen: true,
      price: 54000,
      licensePrice: 9200,
      status: 'Available',
      inventorId: 'inv-2',
      holderId: 'inv-2',
      patentNumber: 'DEMO-SE-2024-0558',
      filedDate: '2024-09-12',
      summary: 'Whisper-quiet vertical-axis turbine that clamps safely onto apartment railings and folds flat during extreme storms.',
      description: 'Built specifically for turbulent city wind corridors between mid- and high-rise buildings. Its dual-helix composite blades capture gusts from any direction at speeds as low as 2.2 m/s while producing less than 31 dB at two meters. Integrated mechanical damping folds the rotor arm inward above 65 km/h.',
      uses: [
        'Apartment balcony micro-generation offsetting lighting and router loads',
        'Rooftop telecom relays needing backup off-grid wind power',
        'Coastal housing developments harnessing evening sea breezes'
      ],
      reported: false,
      reportReason: ''
    },
    {
      id: 'pat-5',
      title: 'Solar Thermal Roof Tile Matrix',
      category: 'Clean Energy',
      isGreen: true,
      price: 85000,
      licensePrice: 15000,
      status: 'Available',
      inventorId: 'inv-4',
      holderId: 'inv-4',
      patentNumber: 'DEMO-JP-2024-1104',
      filedDate: '2024-10-08',
      summary: 'Snap-together slate-look roof tiles combining photovoltaic cells with hidden micro-channels that recover waste heat for domestic hot water.',
      description: 'Conventional solar panels drop efficiency as they heat up in summer. This dual-layer tile circulates low-pressure glycol beneath the PV backing, cooling the cells by up to 16°C while supplying pre-heated water to heat pumps or storage tanks — delivering higher combined energy yield per square meter of roof.',
      uses: [
        'Residential net-zero retrofits preserving traditional roof aesthetics',
        'Hospitals and hotels with continuous hot-water demand',
        'Multi-unit eco-districts linked to shared thermal storage'
      ],
      reported: false,
      reportReason: ''
    },
    {
      id: 'pat-6',
      title: 'Greywater Ceramic Membrane Filter',
      category: 'Water and Sanitation',
      isGreen: true,
      price: 49000,
      licensePrice: 8500,
      status: 'Available',
      inventorId: 'inv-3',
      holderId: 'inv-3',
      patentNumber: 'DEMO-NG-2024-0623',
      filedDate: '2024-07-29',
      summary: 'Gravity-fed pleated ceramic cartridge that cleans shower and laundry greywater for safe toilet flushing and garden irrigation without harsh chemicals.',
      description: 'Using locally sintered clay doped with trace carbon, the self-backflushing cartridge traps soaps, hair, microfibers, and bacteria down to 0.15 microns. Its modular twist-lock housing allows homeowners and janitorial teams to rinse and reuse a single element for over three years.',
      uses: [
        'Apartment buildings cutting potable water consumption by 35–45%',
        'Schools and clinics in water-stressed regions',
        'Urban community gardens reusing wash-station runoff'
      ],
      reported: false,
      reportReason: ''
    },
    {
      id: 'pat-7',
      title: 'Piezoelectric Crosswalk Power Pads',
      category: 'Smart Cities and Transport',
      isGreen: true,
      price: 72000,
      licensePrice: 12000,
      status: 'Available',
      inventorId: 'inv-2',
      holderId: 'inv-2',
      patentNumber: 'DEMO-SE-2025-0041',
      filedDate: '2025-01-05',
      summary: 'Weatherproof kinetic tiles embedded in busy crosswalks that harvest footstep energy to power LED warning beacons and pedestrian counters.',
      description: 'Each slip-resistant tile flexes only 2.5 mm under a pedestrian step, driving a sealed piezoelectric stack that stores micro-charges in supercapacitors. The array runs autonomously without trenching new mains cables, reducing installation cost and improving night-time pedestrian safety.',
      uses: [
        'High-traffic metro station approaches and downtown crosswalks',
        'School zones with flashing safety beacons',
        'Smart-city pedestrian flow analytics without cameras'
      ],
      reported: false,
      reportReason: ''
    },
    {
      id: 'pat-8',
      title: 'Low-Cost Portable Spirometry Patch',
      category: 'Healthcare',
      isGreen: false,
      price: 110000,
      licensePrice: 18000,
      status: 'Available',
      inventorId: 'inv-1',
      holderId: 'inv-1',
      patentNumber: 'DEMO-IN-2024-0933',
      filedDate: '2024-12-01',
      summary: 'Disposable-collar chest patch paired with a smartphone microphone clip for rapid screening of asthma and air-pollution lung strain in field clinics.',
      description: 'Urban air pollution drives rising respiratory illness in areas lacking expensive clinical spirometers. This acoustic-resistance patch measures airflow oscillation patterns during a guided three-second exhale and flags early airway obstruction so clinicians can prioritize follow-up care quickly.',
      uses: [
        'Community clinics conducting air-quality respiratory screening',
        'Home monitoring plans for chronic asthma patients',
        'Occupational health checks for sanitation and transit workers'
      ],
      reported: false,
      reportReason: ''
    },
    {
      id: 'pat-9',
      title: 'Passive Soil Moisture Irrigation Valve',
      category: 'Agriculture and Food',
      isGreen: true,
      price: 28000,
      licensePrice: 5000,
      status: 'Available',
      inventorId: 'inv-5',
      holderId: 'inv-5',
      patentNumber: 'DEMO-BR-2025-0118',
      filedDate: '2025-02-04',
      summary: 'Zero-electricity hydro-mechanical drip valve that automatically opens when root-zone soil dries and closes as soon as moisture stabilizes.',
      description: 'Many farms lose up to 30% of irrigation water to scheduled over-watering. This patented porous-ceramic diaphragm translates capillary soil tension directly into mechanical valve pressure — no batteries, solar panels, or wireless networks required.',
      uses: [
        'Smallholder vegetable farms reducing water and pump fuel costs',
        'Municipal median strips and rooftop green walls',
        'Greenhouse seedbeds requiring steady root hydration'
      ],
      reported: false,
      reportReason: ''
    },
    {
      id: 'pat-10',
      title: 'Edge-AI Fleet Route Emissions Optimizer',
      category: 'Software and AI',
      isGreen: true,
      price: 95000,
      licensePrice: 16500,
      status: 'Available',
      inventorId: 'inv-4',
      holderId: 'inv-4',
      patentNumber: 'DEMO-JP-2025-0226',
      filedDate: '2025-02-14',
      summary: 'Lightweight routing engine that cuts municipal collection-truck fuel burn by 22% using real-time slope, traffic, and bin-fill predictions.',
      description: 'Traditional route planners minimize distance alone, ignoring heavy stop-and-go climbs when waste trucks are full. This patent introduces a fast heuristic graph solver that sequences full-load segments downhill and clusters pickups around predicted fill peaks on standard vehicle tablets.',
      uses: [
        'City waste-collection fleets reducing diesel use and idling emissions',
        'Regional recycling haulers optimizing depot transfers',
        'Last-mile electric delivery vans extending daily battery range'
      ],
      reported: false,
      reportReason: ''
    }
  ];

  // Historical completed patent sales (archived closed deals) so inventors show
  // authentic New (0), Bronze (1-4), Silver (5-9), and Gold (10+) rankings on first load.
  // Live marketplace sales made during the session are added dynamically on top of these.
  const INITIAL_HISTORICAL_SALES = [
    // Dr. Maya Patel (India) — 11 sold (Gold: 10+)
    { id: 'hs-101', title: 'Modular Street-Drain Litter Trap', category: 'Waste Management and Recycling', isGreen: true, price: 32000, soldDate: '2025-01-18', inventorId: 'inv-1', buyerName: 'Nordic Civic Works (Demo)', buyerCountry: 'Norway' },
    { id: 'hs-102', title: 'Low-Temp Plastic Film Pelletizer', category: 'Waste Management and Recycling', isGreen: true, price: 48000, soldDate: '2024-11-26', inventorId: 'inv-1', buyerName: 'EcoLoop Mfg (Demo)', buyerCountry: 'Germany' },
    { id: 'hs-103', title: 'Hospital Sharps Sterilization Cartridge', category: 'Healthcare', isGreen: false, price: 54000, soldDate: '2024-10-03', inventorId: 'inv-1', buyerName: 'MediSafe Systems (Demo)', buyerCountry: 'United Kingdom' },
    { id: 'hs-104', title: 'Battery-Free Compost Aeration Pipe', category: 'Waste Management and Recycling', isGreen: true, price: 19000, soldDate: '2024-08-19', inventorId: 'inv-1', buyerName: 'GreenVille Co-op (Demo)', buyerCountry: 'Canada' },
    { id: 'hs-105', title: 'Solar-Powered UV Water Pitcher', category: 'Water and Sanitation', isGreen: true, price: 27000, soldDate: '2024-07-04', inventorId: 'inv-1', buyerName: 'PureDrop Initiative (Demo)', buyerCountry: 'Kenya' },
    { id: 'hs-106', title: 'Smart Curbside Weight Telemetry Tag', category: 'Smart Cities and Transport', isGreen: true, price: 36000, soldDate: '2024-05-11', inventorId: 'inv-1', buyerName: 'MetroSense AB (Demo)', buyerCountry: 'Sweden' },
    { id: 'hs-107', title: 'Mycelium Insulated Shipping Liner', category: 'Waste Management and Recycling', isGreen: true, price: 41000, soldDate: '2024-03-29', inventorId: 'inv-1', buyerName: 'BioPack Europe (Demo)', buyerCountry: 'Netherlands' },
    { id: 'hs-108', title: 'Micro-Grid Peak Load Shifter', category: 'Clean Energy', isGreen: true, price: 58000, soldDate: '2024-02-07', inventorId: 'inv-1', buyerName: 'Solstice Energy (Demo)', buyerCountry: 'Australia' },
    { id: 'hs-109', title: 'Air-Quality Particulate Wrist Sensor', category: 'Healthcare', isGreen: false, price: 44000, soldDate: '2023-12-15', inventorId: 'inv-1', buyerName: 'UrbanHealth Labs (Demo)', buyerCountry: 'Singapore' },
    { id: 'hs-110', title: 'Glass-Cullet Asphalt Binder', category: 'Waste Management and Recycling', isGreen: true, price: 35000, soldDate: '2023-11-02', inventorId: 'inv-1', buyerName: 'RoadRenew Ltd (Demo)', buyerCountry: 'Ireland' },
    { id: 'hs-111', title: 'Cold-Storage Crop Freshness Seal', category: 'Agriculture and Food', isGreen: true, price: 29000, soldDate: '2023-09-21', inventorId: 'inv-1', buyerName: 'HarvestGuard (Demo)', buyerCountry: 'India' },

    // Lukas Lindqvist (Sweden) — 6 sold (Silver: 5-9)
    { id: 'hs-201', title: 'District Heat Pipe Leak Acoustic Node', category: 'Clean Energy', isGreen: true, price: 64000, soldDate: '2025-02-01', inventorId: 'inv-2', buyerName: 'FjordGrid Energy (Demo)', buyerCountry: 'Denmark' },
    { id: 'hs-202', title: 'E-Bike Shelter Solar Canopy Hinge', category: 'Smart Cities and Transport', isGreen: true, price: 39000, soldDate: '2024-11-09', inventorId: 'inv-2', buyerName: 'Velonity GmbH (Demo)', buyerCountry: 'Germany' },
    { id: 'hs-203', title: 'Silent Street-Sweeper Brush Hub', category: 'Waste Management and Recycling', isGreen: true, price: 31000, soldDate: '2024-09-14', inventorId: 'inv-2', buyerName: 'CleanStreet Oy (Demo)', buyerCountry: 'Finland' },
    { id: 'hs-204', title: 'Snow-Melt Thermal Sidewalk Coil', category: 'Smart Cities and Transport', isGreen: true, price: 52000, soldDate: '2024-06-22', inventorId: 'inv-2', buyerName: 'ArcticBuild (Demo)', buyerCountry: 'Canada' },
    { id: 'hs-205', title: 'Battery Thermal Runaway Vent Valve', category: 'Clean Energy', isGreen: true, price: 68000, soldDate: '2024-04-05', inventorId: 'inv-2', buyerName: 'VoltSafe Corp (Demo)', buyerCountry: 'United States' },
    { id: 'hs-206', title: 'Automated Paper Bale Tension Clamp', category: 'Waste Management and Recycling', isGreen: true, price: 26000, soldDate: '2024-02-18', inventorId: 'inv-2', buyerName: 'RePaper SAS (Demo)', buyerCountry: 'France' },

    // Amara Okafor (Nigeria) — 3 sold (Bronze: 1-4)
    { id: 'hs-301', title: 'Solar Cassava Drying Tray', category: 'Agriculture and Food', isGreen: true, price: 22000, soldDate: '2025-01-08', inventorId: 'inv-3', buyerName: 'AgroSun Cooperative (Demo)', buyerCountry: 'Ghana' },
    { id: 'hs-302', title: 'Rainwater First-Flush Diverter Valve', category: 'Water and Sanitation', isGreen: true, price: 18500, soldDate: '2024-10-17', inventorId: 'inv-3', buyerName: 'AquaNest Africa (Demo)', buyerCountry: 'Kenya' },
    { id: 'hs-303', title: 'Charcoal-Free Biomass Briquette Press', category: 'Waste Management and Recycling', isGreen: true, price: 30000, soldDate: '2024-07-30', inventorId: 'inv-3', buyerName: 'EcoHeat Ventures (Demo)', buyerCountry: 'Nigeria' },

    // Kenji Takahashi (Japan) — 2 sold (Bronze: 1-4)
    { id: 'hs-401', title: 'Predictive Landfill Methane Alert AI', category: 'Software and AI', isGreen: true, price: 76000, soldDate: '2024-12-12', inventorId: 'inv-4', buyerName: 'Pacific EcoTech (Demo)', buyerCountry: 'Australia' },
    { id: 'hs-402', title: 'Compact Substation Noise Baffle', category: 'Clean Energy', isGreen: true, price: 42000, soldDate: '2024-10-25', inventorId: 'inv-4', buyerName: 'Kansai Grid Demo (Demo)', buyerCountry: 'Japan' }

    // Sofia Morales (Brazil) — 0 sold (New: 0)
  ];

  // Historical licensed records so Licensed tab has realistic items too
  const INITIAL_HISTORICAL_LICENSES = [
    { id: 'hl-1', title: 'Smart Bin Optical Waste Sorter', category: 'Waste Management and Recycling', isGreen: true, price: 8000, licensedDate: '2025-01-25', inventorId: 'inv-1', licenseeName: 'CleanMetro Pilots (Demo)', licenseeCountry: 'Singapore' },
    { id: 'hl-2', title: 'Foldable Balcony Micro-Wind Turbine', category: 'Clean Energy', isGreen: true, price: 9200, licensedDate: '2024-12-03', inventorId: 'inv-2', licenseeName: 'EcoLiving Estates (Demo)', licenseeCountry: 'Netherlands' }
  ];

  // Pre-seeded saved patents for Demo Buyer Marcus Weber
  const INITIAL_SAVED = {
    'buyer-1': ['pat-2', 'pat-6']
  };

  // Pre-seeded requests so Inventor & Buyer dashboards have immediate demo activity
  const INITIAL_REQUESTS = [
    {
      id: 'req-1001',
      patentId: 'pat-1',
      buyerId: 'buyer-1',
      inventorId: 'inv-1',
      dealType: 'buy',
      message: 'Our Munich municipal recycling pilot is evaluating optical lid sorters for 200 stations. Would love to review the NDA and technical specs.',
      status: 'Pending',
      createdAt: '2025-02-20'
    },
    {
      id: 'req-1002',
      patentId: 'pat-4',
      buyerId: 'buyer-1',
      inventorId: 'inv-2',
      dealType: 'license',
      message: 'Interested in a 2-year European manufacturing license for our residential eco-housing portfolio.',
      status: 'Accepted',
      createdAt: '2025-02-15',
      dealId: 'deal-2001'
    }
  ];

  // Pre-seeded active deal in step 0 (NDA) so both sides can walk through all 5 steps right away
  const INITIAL_DEALS = [
    {
      id: 'deal-2001',
      requestId: 'req-1002',
      patentId: 'pat-4',
      buyerId: 'buyer-1',
      inventorId: 'inv-2',
      dealType: 'license', // 'buy' | 'license'
      amount: 9200,
      isGreen: true,
      currentStep: 0, // 0: NDA, 1: Review, 2: Agreement, 3: Escrow, 4: Transfer
      ndaAccepted: false,
      ndaAcceptedAt: null,
      reviewConfirmed: false,
      agreementConfirmed: false,
      escrowPaid: false,
      escrowFailed: false,
      transferCompleted: false,
      transferFailed: false,
      status: 'Active', // 'Active' | 'Completed' | 'Cancelled'
      createdAt: '2025-02-15',
      completedAt: null
    }
  ];

  global.LUENSORT_DATA = {
    COUNTRIES,
    CATEGORIES,
    FEES,
    PRICING_PLANS,
    DEAL_STEPS,
    SAMPLE_ID_DATA_URI,
    INITIAL_USERS,
    INITIAL_PATENTS,
    INITIAL_HISTORICAL_SALES,
    INITIAL_HISTORICAL_LICENSES,
    INITIAL_SAVED,
    INITIAL_REQUESTS,
    INITIAL_DEALS
  };
})(window);
