export function computeModel(params, lang = 'en') {
  const tx = Number(params.transcriptionRate ?? 70);
  const tl = Number(params.ribosomeSpeed ?? 65);
  const stopTrigger = Number(params.stopCodonTrigger ?? 0);

  const isTruncated = stopTrigger === 1;
  const maxAa = isTruncated ? 4 : 9;
  const mrnaRate = Math.round(tx * 0.55); // nt/s
  const aaRate = Number((Math.min(tx * 1.1, tl) * 0.22).toFixed(1)); // aa/s
  const functionalYield = isTruncated
    ? 12
    : Math.min(100, Math.round((Math.min(tx, tl) / 100) * 105));

  const isHi = lang === 'hi';

  return {
    derived: {
      tx,
      tl,
      stopTrigger,
      isTruncated,
      maxAa,
      mrnaRate,
      aaRate,
      functionalYield,
    },
    telemetry: [
      {
        id: 'mrna',
        label: isHi ? 'mRNA अनुलेखन दर' : 'mRNA Synthesis Rate',
        value: `${mrnaRate}`,
        unit: 'nt/s',
        status: tx < 30 ? 'warning' : 'normal',
        accent: 'cyan',
      },
      {
        id: 'aarate',
        label: isHi ? 'पेप्टाइड निर्माण गति' : 'Translation Speed',
        value: `${aaRate}`,
        unit: 'aa/s',
        status: tl < 30 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
      {
        id: 'length',
        label: isHi ? 'प्रोटीन श्रृंखला लंबाई' : 'Polypeptide Length',
        value: `${maxAa} / 9`,
        unit: 'aa',
        status: isTruncated ? 'critical' : 'optimal',
        accent: isTruncated ? 'coral' : 'amber',
      },
      {
        id: 'yield',
        label: isHi ? 'कार्यात्मक प्रोटीन उपज' : 'Functional Protein Yield',
        value: `${functionalYield}`,
        unit: '%',
        status: isTruncated ? 'critical' : functionalYield < 50 ? 'warning' : 'optimal',
        accent: isTruncated ? 'coral' : 'emerald',
      },
    ],
  };
}
