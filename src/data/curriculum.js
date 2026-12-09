import { SUBJECTS } from './subjects.js';
import { TOPICS as BIOLOGY_TOPICS } from '../modules/biology/registry.js';
import { CHEMISTRY_TOPICS } from '../modules/chemistry/index.js';
import { COMPUTER_SCIENCE_TOPICS } from '../modules/computer-science/index.js';
import { WEB_DEVELOPMENT_TOPICS } from '../modules/web-development/index.js';
import { REAL_LIFE_EXAMPLES } from './realLifeExamples.js';

const withRealLifeExample = (topic) => ({
  ...topic,
  realLifeExample:
    topic.realLifeExample || REAL_LIFE_EXAMPLES[topic.id] || topic.analogy,
});

export const CURRICULUM_TIERS = [
  { id: 'basic', title: { en: 'Basic', hi: 'बुनियादी' } },
  { id: 'intermediate', title: { en: 'Intermediate', hi: 'मध्यम' } },
  { id: 'advance', title: { en: 'Advance', hi: 'उन्नत' } },
];

export const CURRICULUM = [
  ...BIOLOGY_TOPICS.map((rawTopic) => {
    const topic = withRealLifeExample(rawTopic);
    return ({
    ...topic,
    description:
      topic.description || topic.inBrief?.whatHappens || topic.analogy,
    learningFocus:
      topic.learningFocus ||
      topic.inBrief?.examTakeaway ||
      topic.inBrief?.whyItMatters ||
      topic.analogy,
    subjectId: 'biology',
    level: topic.level || topic.tier,
    interactiveTypes: topic.interactiveTypes || ['simulation', 'visualizer'],
    status: 'available',
  }); }),
  ...CHEMISTRY_TOPICS.map((rawTopic) => {
    const topic = withRealLifeExample(rawTopic);
    return ({
    ...topic,
    subjectId: 'chemistry',
    level: topic.level || topic.tier,
    interactiveTypes: topic.interactiveTypes || ['simulation', 'visualizer'],
    status: 'available',
  }); }),
  ...COMPUTER_SCIENCE_TOPICS.map((rawTopic) => {
    const topic = withRealLifeExample(rawTopic);
    return ({
    ...topic,
    subjectId: 'computer-science',
    level: topic.level || topic.tier,
    interactiveTypes: topic.interactiveTypes || ['simulation', 'visualizer'],
    status: 'available',
  }); }),
  ...WEB_DEVELOPMENT_TOPICS.map((rawTopic) => {
    const topic = withRealLifeExample(rawTopic);
    return ({
    ...topic,
    subjectId: 'web-development',
    level: topic.level || topic.tier,
    interactiveTypes: topic.interactiveTypes || ['simulation', 'visualizer'],
    status: 'available',
  }); }),
];

export const CURRICULUM_BY_SUBJECT = Object.fromEntries(
  SUBJECTS.map((subject) => [
    subject.id,
    CURRICULUM.filter((topic) => topic.subjectId === subject.id),
  ])
);

export const CURRICULUM_TOPIC_MAP = Object.fromEntries(
  CURRICULUM.map((topic) => [topic.id, topic])
);
