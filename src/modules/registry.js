import {
  computeModuleModel as computeBiologyModel,
  DEFAULT_PARAMS as BIOLOGY_DEFAULT_PARAMS,
  LAZY_CANVAS_2D as BIOLOGY_CANVAS_2D,
  LAZY_SCENE_3D as BIOLOGY_SCENE_3D,
  TIER_GROUPS,
  TOPICS as BIOLOGY_TOPICS,
} from './biology/registry.js';
import {
  CHEMISTRY_MODULES,
  CHEMISTRY_TOPICS,
  computeChemistryModel,
  DEFAULT_PARAMS as CHEMISTRY_DEFAULT_PARAMS,
  LAZY_CANVAS_2D as CHEMISTRY_CANVAS_2D,
  LAZY_SCENE_3D as CHEMISTRY_SCENE_3D,
} from './chemistry/index.js';
import {
  COMPUTER_SCIENCE_TOPICS,
  computeComputerScienceModel,
  DEFAULT_PARAMS as COMPUTER_SCIENCE_DEFAULT_PARAMS,
  LAZY_CANVAS_2D as COMPUTER_SCIENCE_CANVAS_2D,
  LAZY_SCENE_3D as COMPUTER_SCIENCE_SCENE_3D,
} from './computer-science/index.js';
import {
  WEB_DEVELOPMENT_TOPICS,
  computeWebDevelopmentModel,
  DEFAULT_PARAMS as WEB_DEVELOPMENT_DEFAULT_PARAMS,
  LAZY_CANVAS_2D as WEB_DEVELOPMENT_CANVAS_2D,
  LAZY_SCENE_3D as WEB_DEVELOPMENT_SCENE_3D,
} from './web-development/index.js';

export const TOPICS = [
  ...BIOLOGY_TOPICS,
  ...CHEMISTRY_TOPICS,
  ...COMPUTER_SCIENCE_TOPICS,
  ...WEB_DEVELOPMENT_TOPICS,
].sort(
  (first, second) => first.order - second.order
);

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((topic) => [topic.id, topic]));

export const DEFAULT_PARAMS = {
  ...BIOLOGY_DEFAULT_PARAMS,
  ...CHEMISTRY_DEFAULT_PARAMS,
  ...COMPUTER_SCIENCE_DEFAULT_PARAMS,
  ...WEB_DEVELOPMENT_DEFAULT_PARAMS,
};

const CHEMISTRY_TOPIC_IDS = new Set(CHEMISTRY_TOPICS.map((topic) => topic.id));
const COMPUTER_SCIENCE_TOPIC_IDS = new Set(
  COMPUTER_SCIENCE_TOPICS.map((topic) => topic.id)
);
const WEB_DEVELOPMENT_TOPIC_IDS = new Set(
  WEB_DEVELOPMENT_TOPICS.map((topic) => topic.id)
);

export function computeModuleModel(moduleId, params, language = 'en') {
  if (COMPUTER_SCIENCE_TOPIC_IDS.has(moduleId)) {
    return computeComputerScienceModel(moduleId, params, language);
  }
  if (WEB_DEVELOPMENT_TOPIC_IDS.has(moduleId)) {
    return computeWebDevelopmentModel(moduleId, params, language);
  }
  if (CHEMISTRY_TOPIC_IDS.has(moduleId)) {
    return computeChemistryModel(moduleId, params, language);
  }
  return computeBiologyModel(moduleId, params, language);
}

export { TIER_GROUPS };

export const LAZY_CANVAS_2D = {
  ...BIOLOGY_CANVAS_2D,
  ...CHEMISTRY_CANVAS_2D,
  ...COMPUTER_SCIENCE_CANVAS_2D,
  ...WEB_DEVELOPMENT_CANVAS_2D,
};

export const LAZY_SCENE_3D = {
  ...BIOLOGY_SCENE_3D,
  ...CHEMISTRY_SCENE_3D,
  ...COMPUTER_SCIENCE_SCENE_3D,
  ...WEB_DEVELOPMENT_SCENE_3D,
};
