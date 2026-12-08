export const DEFAULT_PARAMS = {
  externalSalt: 0.9,
  permeability: 65,
  temperature: 37,
};

export const CONFIG = {
  id: 'osmosis-water-potential',
  tier: 'basic',
  order: 1,
  iconName: 'Droplets',
  accent: 'emerald',
  category: { en: 'Cell Biology / Plant Physiology', hi: 'कोशिका एवं पादप शरीर क्रिया' },
  difficulty: { en: 'Foundation', hi: 'बुनियादी' },
  readTime: { en: '~4 mins', hi: '~4 मिनट' },
  title: {
    en: 'Osmosis & Water Potential',
    hi: 'परासरण (Osmosis) और जल विभव (Water Potential)',
  },
  analogy: {
    en: 'Imagine a crowded concert hall separated from an empty lobby by turnstiles that only let guests (water) pass, not VIPs (salt). Water always rushes toward the more crowded VIP side to dilute it—causing a Red Blood Cell to swell like an overfilled water balloon in pure water or shrivel like a raisin in brine.',
    hi: 'कल्पना करें कि एक भीड़-भाड़ वाले हॉल और खाली लॉबी के बीच ऐसे गेट हैं जिनसे केवल पानी निकल सकता है, नमक नहीं। पानी हमेशा अधिक नमक (भीड़) वाली ओर बहता है—जिससे शुद्ध पानी में लाल रक्त कोशिका गुब्बारे की तरह फूलकर फट सकती है और खारे पानी में किशमिश की तरह सिकुड़ जाती है।',
  },
  sliders: [
    {
      key: 'externalSalt',
      min: 0.0,
      max: 2.0,
      step: 0.05,
      unit: '% NaCl',
      label: { en: 'External Salt Conc.', hi: 'बाह्य नमक सांद्रता (% NaCl)' },
      description: {
        en: '0.9% NaCl is Isotonic to RBC cytoplasm. <0.9% = Hypotonic, >0.9% = Hypertonic.',
        hi: '0.9% NaCl समपरासारी (Isotonic) है। <0.9% अल्पपरासारी, >0.9% अतिपरासारी।',
      },
      formatValue: (v, lang) => {
        const tag =
          v < 0.78
            ? lang === 'hi'
              ? 'अल्पपरासारी'
              : 'Hypotonic'
            : v <= 1.02
            ? lang === 'hi'
              ? 'समपरासारी'
              : 'Isotonic'
            : lang === 'hi'
            ? 'अतिपरासारी'
            : 'Hypertonic';
        return `${Number(v).toFixed(2)}% (${tag})`;
      },
    },
    {
      key: 'permeability',
      min: 10,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Membrane Permeability', hi: 'झिल्ली पारगम्यता (Aquaporins)' },
      description: {
        en: 'Density of open Aquaporin water channels accelerating osmotic equilibrium.',
        hi: 'एक्वापोरिन जल चैनलों की संख्या जो परासरण की दर को तेज़ करती है।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'temperature',
      min: 5,
      max: 45,
      step: 1,
      unit: '°C',
      label: { en: 'Solution Temperature', hi: 'विलयन तापमान (°C)' },
      description: {
        en: 'Increases kinetic energy of H₂O molecules, speeding diffusion across lipid bilayer.',
        hi: 'जल के अणुओं की गतिज ऊर्जा बढ़ाकर झिल्ली के पार विसरण तेज़ करता है।',
      },
      formatValue: (v) => `${v} °C`,
    },
  ],
  presets: [
    {
      id: 'isotonic',
      title: { en: 'Normal IV Saline (0.9%)', hi: 'सामान्य IV सलाइन (0.9%)' },
      badge: { en: 'Isotonic', hi: 'समपरासारी' },
      description: {
        en: 'Zero net water flow; RBC maintains healthy biconcave shape (100% volume).',
        hi: 'शून्य शुद्ध जल प्रवाह; लाल रक्त कोशिका अपना स्वस्थ द्वि-अवतल आकार रखती है।',
      },
      values: { externalSalt: 0.9, permeability: 65, temperature: 37 },
    },
    {
      id: 'hypotonic',
      title: { en: 'Distilled Water Shock', hi: 'आसुत जल (Lysis जोखिम)' },
      badge: { en: 'Hemolysis Risk', hi: 'फटने का खतरा' },
      description: {
        en: '0.1% NaCl drives rapid water influx, swelling RBC toward membrane rupture.',
        hi: '0.1% NaCl में पानी तेजी से अंदर घुसता है और कोशिका फटने (Hemolysis) लगती है।',
      },
      values: { externalSalt: 0.1, permeability: 95, temperature: 37 },
    },
    {
      id: 'hypertonic',
      title: { en: 'Concentrated Brine (1.9%)', hi: 'गाढ़ा खारा विलयन (1.9%)' },
      badge: { en: 'Crenation', hi: 'सिकुड़न' },
      description: {
        en: 'Water exits the RBC rapidly, causing spiky shrinkage (crenation).',
        hi: 'कोशिका से पानी बाहर निकलने से RBC सिकुड़कर काँटेदार (Crenated) हो जाती है।',
      },
      values: { externalSalt: 1.9, permeability: 80, temperature: 37 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Water moves passively across the semipermeable phospholipid bilayer (mostly via Aquaporin channels) from higher water potential (lower solute) to lower water potential (higher solute) until osmotic pressures equalize.',
      hi: 'जल अर्धपारगम्य फॉस्फोलिपिड झिल्ली (मुख्यतः एक्वापोरिन चैनलों से) द्वारा अधिक जल विभव (कम विलेय) से कम जल विभव (अधिक विलेय) की ओर निष्क्रिय रूप से बहता है।',
    },
    whyItMatters: {
      en: 'IV drips must strictly match blood osmolarity (~0.9% NaCl / 300 mOsm/L). Injecting pure water intravenously causes catastrophic hemolysis, while hypertonic fluid dehydrates cells.',
      hi: 'अस्पताल में IV ड्रिप रक्त की परासरण सांद्रता (0.9% NaCl) के बराबर होनी चाहिए; शुद्ध पानी चढ़ाने से रक्त कोशिकाएँ फट सकती हैं।',
    },
    homeostasis: {
      en: 'Unlike animal RBCs that burst in hypotonic solutions, plant cells possess a rigid cellulose cell wall that builds Turgor Pressure (wall pressure) to halt excess water entry.',
      hi: 'जंतु कोशिकाओं (RBC) के विपरीत, पादप कोशिकाओं में दृढ़ कोशिका भित्ति होती है जो टर्गर दबाव (Turgor Pressure) बनाकर उन्हें फटने से बचाती है।',
    },
    examTakeaway: {
      en: 'NEET Formula: Water Potential Ψw = Ψs + Ψp. Pure water has Ψw = 0 (maximum). In an isotonic solution, RBCs have zero NET water movement (equal influx & efflux).',
      hi: 'NEET सूत्र: जल विभव Ψw = Ψs + Ψp। शुद्ध जल का Ψw = 0 (अधिकतम) होता है। समपरासारी विलयन में अंदर और बाहर जाने वाला जल बराबर (शुद्ध प्रवाह शून्य) होता है।',
    },
  },
  quiz: [
    {
      question: {
        en: 'What happens to a human Red Blood Cell placed in 0.2% NaCl solution?',
        hi: 'मानव लाल रक्त कोशिका (RBC) को 0.2% NaCl विलयन में रखने पर क्या होगा?',
      },
      options: {
        en: [
          'It shrinks and undergoes crenation',
          'It swells and may burst (hemolysis) due to water influx',
          'Nothing happens because 0.2% NaCl is isotonic',
          'Salt ions actively pump water out of the RBC',
        ],
        hi: [
          'यह सिकुड़कर क्रेनेशन दर्शाएगी',
          'पानी अंदर आने से यह फूल जाएगी और फट (Hemolysis) सकती है',
          'कुछ नहीं होगा क्योंकि 0.2% समपरासारी है',
          'नमक आयन पानी को बाहर पंप करेंगे',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'RBC cytoplasm equals ~0.9% NaCl. A 0.2% NaCl bath is strongly hypotonic, so water rushes into the cell down its osmotic gradient, causing swelling and hemolysis.',
        hi: 'RBC का कोशिका द्रव्य ~0.9% NaCl के बराबर है। 0.2% NaCl अल्पपरासारी है, इसलिए पानी अंदर प्रवेश कर कोशिका को फुलाकर फाड़ सकता है।',
      },
    },
    {
      question: {
        en: 'Why does a plant cell NOT burst when placed in pure distilled water, unlike an RBC?',
        hi: 'शुद्ध आसुत जल में रखने पर पादप कोशिका RBC की तरह क्यों नहीं फटती?',
      },
      options: {
        en: [
          'Plant membranes have no aquaporins',
          'The rigid cellulose cell wall exerts counter-balancing Turgor/Wall Pressure',
          'Chloroplasts consume all excess water',
          'Plant cytoplasm has 0% solutes',
        ],
        hi: [
          'पादप झिल्ली में एक्वापोरिन नहीं होते',
          'दृढ़ सेल्यूलोज़ कोशिका भित्ति विपरीत भित्ति दाब (Wall Pressure) लगाती है',
          'हरितलवक सारा पानी सोख लेते हैं',
          'पादप कोशिका में विलेय शून्य होते हैं',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'As water enters the central vacuole, the protoplast presses against the rigid cell wall, creating positive pressure potential (Ψp) until Ψw = 0.',
        hi: 'पानी प्रवेश करने पर कोशिका भित्ति विपरीत दाब (Turgor/Wall Pressure) डालती है जिससे अधिक जल प्रवेश रुक जाता है।',
      },
    },
    {
      question: {
        en: 'At 0.9% NaCl (isotonic), what is true about water molecules across the membrane?',
        hi: '0.9% NaCl (समपरासारी) विलयन में झिल्ली के आर-पार जल के अणुओं के बारे में क्या सत्य है?',
      },
      options: {
        en: [
          'All water molecules stop moving completely',
          'Water moves inward and outward at equal rates (zero net flux)',
          'Only salt crosses through aquaporins',
          'Water moves exclusively outward',
        ],
        hi: [
          'सभी जल अणु पूरी तरह रुक जाते हैं',
          'जल अंदर और बाहर समान दर से जाता है (शुद्ध प्रवाह शून्य)',
          'केवल नमक एक्वापोरिन से गुजरता है',
          'जल केवल बाहर जाता है',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Dynamic equilibrium! Individual H₂O molecules continue crossing in both directions at equal speeds, producing zero net volume change.',
        hi: 'यह गतिशील संतुलन है—जल के अणु दोनों ओर समान गति से जाते हैं, जिससे शुद्ध आयतन में कोई बदलाव नहीं होता।',
      },
    },
  ],
};
