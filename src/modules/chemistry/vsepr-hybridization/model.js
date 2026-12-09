const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const bondPairs = clamp(Math.round(Number(params.bondPairs ?? 4)), 2, 6);
  const lonePairs = clamp(Math.round(Number(params.lonePairs ?? 0)), 0, 3);
  const repulsion = clamp(Number(params.repulsion ?? 100), 80, 130);
  const stericNumber = bondPairs + lonePairs;
  const geometryByDomains = {
    2: ['Linear', 'रेखीय'],
    3: ['Trigonal planar', 'त्रिकोणीय समतलीय'],
    4: ['Tetrahedral', 'चतुष्फलकीय'],
    5: ['Trigonal bipyramidal', 'त्रिकोणीय द्विपिरामिडीय'],
    6: ['Octahedral', 'अष्टफलकीय'],
    7: ['Pentagonal bipyramidal', 'पंचभुजीय द्विपिरामिडीय'],
    8: ['Square antiprismatic', 'वर्गाकार एंटीप्रिज़्मीय'],
    9: ['Trigonal prismatic (model)', 'त्रिकोणीय प्रिज़्मीय (मॉडल)'],
  };
  const hybridByDomains = { 2: 'sp', 3: 'sp²', 4: 'sp³', 5: 'sp³d', 6: 'sp³d²' };
  const idealAngles = { 2: 180, 3: 120, 4: 109.5, 5: 90, 6: 90 };
  const angleCompression = Math.max(0, lonePairs * 2.5 * (repulsion / 100));
  const bondAngle = Math.max(60, (idealAngles[stericNumber] || 90) - angleCompression);
  const geometry = geometryByDomains[stericNumber] || geometryByDomains[6];
  const isHindi = language === 'hi';

  return {
    derived: {
      bondPairs,
      lonePairs,
      repulsion,
      stericNumber,
      geometry: geometry[isHindi ? 1 : 0],
      hybridization: hybridByDomains[stericNumber] || (isHindi ? 'विस्तारित domain मॉडल' : 'expanded-domain model'),
      bondAngle,
      currentValue: `${bondAngle.toFixed(1)}°`,
      direction: isHindi
        ? `${geometry[1]} ज्यामिति · ${hybridByDomains[stericNumber] || 'विस्तारित मॉडल'}`
        : `${geometry[0]} geometry · ${hybridByDomains[stericNumber] || 'expanded model'}`,
      progress: clamp((stericNumber / 9) * 100, 0, 100),
      domains: Array.from({ length: stericNumber }, (_, index) => ({
        index,
        type: index < bondPairs ? 'bond' : 'lone',
        angle: (index / stericNumber) * Math.PI * 2,
      })),
    },
    telemetry: [
      { id: 'steric-number', label: isHindi ? 'स्टेरिक संख्या' : 'Steric number', value: `${stericNumber}`, unit: 'domains', status: 'normal', accent: 'cyan' },
      { id: 'geometry', label: isHindi ? 'Electron geometry' : 'Electron geometry', value: geometry[isHindi ? 1 : 0], unit: '', status: 'optimal', accent: 'violet' },
      { id: 'hybridization', label: isHindi ? 'संकरण मॉडल' : 'Hybridization model', value: hybridByDomains[stericNumber] || 'expanded', unit: '', status: 'normal', accent: 'emerald' },
      { id: 'bond-angle', label: isHindi ? 'अनुमानित bond angle' : 'Approx. bond angle', value: bondAngle.toFixed(1), unit: '°', status: lonePairs ? 'warning' : 'normal', accent: 'amber' },
    ],
  };
}
