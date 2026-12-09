import { SUBJECT_MAP } from './subjects.js';

const LEVEL_ALIASES = {
  basic: 'beginner',
  beginner: 'beginner',
  intermediate: 'intermediate',
  advance: 'advanced',
  advanced: 'advanced',
};

function collectText(value, result = []) {
  if (typeof value === 'string') {
    result.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((entry) => collectText(entry, result));
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach((entry) => collectText(entry, result));
  }
  return result;
}

function normalizeText(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .trim();
}

function containsQuery(value, query) {
  return collectText(value).some((text) => normalizeText(text).includes(query));
}

export function getTopicRelevanceScore(topic, query) {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) return 0;

  const titles = collectText(topic.title).map(normalizeText);
  if (titles.some((title) => title === normalizedQuery)) return 500;
  if (titles.some((title) => title.startsWith(normalizedQuery))) return 400;
  if (titles.some((title) => title.includes(normalizedQuery))) return 300;

  const subject = SUBJECT_MAP[topic.subjectId];
  if (
    containsQuery(
      [topic.keywords, topic.tags, topic.category, topic.track, topic.level, topic.tier, subject?.title],
      normalizedQuery
    )
  ) {
    return 200;
  }
  if (
    containsQuery(
      [
        topic.description,
        topic.learningFocus,
        topic.examFocus,
        topic.inBrief?.examTakeaway,
        topic.inBrief?.whyItMatters,
        topic.inBrief?.whatHappens,
        subject?.description,
        subject?.examFocus,
        subject?.learningFocus,
      ],
      normalizedQuery
    )
  ) {
    return 100;
  }

  return containsQuery(topic, normalizedQuery) ? 25 : 0;
}

export function getTopicLevel(topic) {
  return LEVEL_ALIASES[topic.level || topic.tier] || 'beginner';
}

export function getTopicInteractiveTypes(topic) {
  return topic.interactiveTypes || ['simulation', 'visualizer'];
}

export function filterCatalogTopics({
  topics,
  query = '',
  subjectFilter = 'all',
  searchAcrossSubjects = true,
  activeSubject = 'biology',
  levelFilter = 'all',
  modeFilter = 'all',
}) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const scopedSubject =
    subjectFilter !== 'all'
      ? subjectFilter
      : searchAcrossSubjects
        ? 'all'
        : activeSubject;

  const matches = topics
    .map((topic, index) => ({ topic, index }))
    .filter(({ topic }) => {
      if (scopedSubject !== 'all' && topic.subjectId !== scopedSubject) return false;
      if (levelFilter !== 'all' && getTopicLevel(topic) !== levelFilter) return false;
      if (
        modeFilter !== 'all' &&
        !getTopicInteractiveTypes(topic).includes(modeFilter)
      ) {
        return false;
      }

      if (!normalizedQuery) return true;
      return getTopicRelevanceScore(topic, normalizedQuery) > 0;
    });

  if (!normalizedQuery) return matches.map(({ topic }) => topic);

  return matches
    .sort(
      (first, second) =>
        getTopicRelevanceScore(second.topic, normalizedQuery) -
          getTopicRelevanceScore(first.topic, normalizedQuery) ||
        first.index - second.index
    )
    .map(({ topic }) => topic);
}
