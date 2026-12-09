const bilingual = ([en, hi]) => ({ en, hi });

export function createWebTopic(definition) {
  const sliders = definition.sliders.map((slider) => ({
    key: slider.key,
    min: slider.min,
    max: slider.max,
    step: slider.step,
    unit: slider.unit || '',
    label: bilingual(slider.label),
    description: bilingual(slider.description),
    formatValue: slider.options
      ? (value, language) => slider.options[language][Math.round(value)]
      : (value) => `${Number(value).toLocaleString()}${slider.unit ? ` ${slider.unit}` : ''}`,
  }));
  const presets = definition.presets.map((preset) => ({
    id: preset.id,
    title: bilingual(preset.title),
    badge: bilingual(preset.badge),
    description: bilingual(preset.description),
    values: preset.values,
  }));
  const quiz = definition.quiz.map((question) => ({
    question: bilingual(question.question),
    options: {
      en: question.options[0],
      hi: question.options[1],
    },
    correctIndex: question.correctIndex,
    explanation: bilingual(question.explanation),
  }));
  const projectChecks = {
    en: definition.activity.projectChecks.map(([en]) => en),
    hi: definition.activity.projectChecks.map(([, hi]) => hi),
  };
  const activity = {
    mode: 'practice',
    steps: {
      en: definition.activity.steps[0],
      hi: definition.activity.steps[1],
    },
    challenge: bilingual(definition.activity.challenge),
    tutorHint: bilingual(definition.activity.tutorHint),
    reportSummary: bilingual(definition.activity.reportSummary),
    starterCode: definition.activity.starterCode,
    projectChecks,
  };
  const level = definition.level;
  const tier = level === 'beginner' ? 'basic' : level === 'advanced' ? 'advance' : level;
  const config = {
    id: definition.id,
    subjectId: 'web-development',
    level,
    tier,
    order: definition.order,
    iconName: 'Code2',
    accent: definition.accent,
    category: bilingual(definition.category),
    difficulty: bilingual(definition.difficulty),
    readTime: bilingual(definition.readTime),
    title: bilingual(definition.title),
    description: bilingual(definition.description),
    learningFocus: bilingual(definition.learningFocus),
    interactiveTypes: ['simulation', 'visualizer', 'practice'],
    keywords: {
      en: definition.keywords[0],
      hi: definition.keywords[1],
    },
    tags: {
      en: definition.keywords[0],
      hi: definition.keywords[1],
    },
    keyParameters: sliders.map(({ label }) => label),
    analogy: bilingual(definition.analogy),
    realLifeExample: definition.realLifeExample
      ? bilingual(definition.realLifeExample)
      : undefined,
    sliders,
    presets,
    inBrief: {
      whatHappens: bilingual(definition.inBrief[0]),
      whyItMatters: bilingual(definition.inBrief[1]),
      homeostasis: bilingual(definition.inBrief[2]),
      examTakeaway: bilingual(definition.inBrief[3]),
      keyRules: definition.inBrief[4]
        ? bilingual(definition.inBrief[4])
        : undefined,
      commonMistakes: definition.inBrief[5]
        ? bilingual(definition.inBrief[5])
        : undefined,
    },
    quiz,
    activity,
  };

  return {
    CONFIG: config,
    DEFAULT_PARAMS: Object.fromEntries(
      definition.sliders.map((slider) => [slider.key, slider.defaultValue])
    ),
  };
}
