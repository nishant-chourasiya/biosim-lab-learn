export function computeModel(params, lang = 'en') {
  const helicase = Number(params.helicaseSpeed ?? 65);
  const pol = Number(params.polymeraseRate ?? 70);
  const ligase = Number(params.ligaseRate ?? 75);

  const forkRateBp = Math.round(Math.min(helicase, pol * 1.15) * 10); // bp/s (up to ~1000 bp/s in E.coli)
  const unsealedNicks = Math.max(0, Math.round((pol - ligase) / 8));
  const ssDnaExposure = Math.max(0, helicase - pol);
  const integrityPct = Math.max(
    25,
    Math.min(100, Math.round(100 - unsealedNicks * 6 - Math.max(0, ssDnaExposure - 10) * 0.7))
  );

  const isHi = lang === 'hi';

  return {
    derived: {
      helicase,
      pol,
      ligase,
      forkRateBp,
      unsealedNicks,
      ssDnaExposure,
      integrityPct,
    },
    telemetry: [
      {
        id: 'fork',
        label: isHi ? 'प्रतिकृति द्विशाख गति' : 'Replication Fork Speed',
        value: `${forkRateBp}`,
        unit: 'bp/s',
        status: forkRateBp < 300 ? 'warning' : 'optimal',
        accent: 'cyan',
      },
      {
        id: 'nicks',
        label: isHi ? 'असंबद्ध ओकाज़ाकी अंतराल' : 'Unsealed Okazaki Nicks',
        value: `${unsealedNicks}`,
        unit: isHi ? 'अंतराल' : 'nicks',
        status: unsealedNicks > 4 ? 'critical' : unsealedNicks > 1 ? 'warning' : 'optimal',
        accent: 'amber',
      },
      {
        id: 'ssdna',
        label: isHi ? 'एकल-रज्जु (ssDNA) तनाव' : 'Exposed ssDNA Stress',
        value: ssDnaExposure > 20 ? (isHi ? 'उच्च' : 'High') : isHi ? 'सुरक्षित' : 'Low',
        unit: `${ssDnaExposure}%`,
        status: ssDnaExposure > 25 ? 'critical' : ssDnaExposure > 12 ? 'warning' : 'optimal',
        accent: 'coral',
      },
      {
        id: 'integrity',
        label: isHi ? 'नव-रज्जु अखंडता' : 'Daughter Strand Integrity',
        value: `${integrityPct}`,
        unit: '%',
        status: integrityPct < 60 ? 'critical' : integrityPct < 82 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
    ],
  };
}
