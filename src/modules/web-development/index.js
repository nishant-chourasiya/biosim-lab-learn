import { lazy } from 'react';
import { REAL_LIFE_EXAMPLES } from '../../data/realLifeExamples.js';
import * as cachingConfig from './beginner/caching-load-balancing/config.js';
import * as cachingModel from './beginner/caching-load-balancing/model.js';
import * as htmlConfig from './beginner/html-playground/config.js';
import * as htmlModel from './beginner/html-playground/model.js';
import * as cssConfig from './beginner/css-sandbox/config.js';
import * as cssModel from './beginner/css-sandbox/model.js';
import * as javascriptConfig from './beginner/javascript-practice/config.js';
import * as javascriptModel from './beginner/javascript-practice/model.js';
import * as reactConfig from './intermediate/react-component-builder/config.js';
import * as reactModel from './intermediate/react-component-builder/model.js';
import * as apiConfig from './intermediate/api-integration-lab/config.js';
import * as apiModel from './intermediate/api-integration-lab/model.js';
import * as authenticationConfig from './intermediate/authentication-simulator/config.js';
import * as authenticationModel from './intermediate/authentication-simulator/model.js';
import * as mernConfig from './advanced/mern-stack-project-lab/config.js';
import * as mernModel from './advanced/mern-stack-project-lab/model.js';
import * as dockerConfig from './advanced/docker-deployment-lab/config.js';
import * as dockerModel from './advanced/docker-deployment-lab/model.js';
import * as cicdConfig from './advanced/cicd-pipeline-simulator/config.js';
import * as cicdModel from './advanced/cicd-pipeline-simulator/model.js';
import * as systemDesignConfig from './advanced/system-design-playground/config.js';
import * as systemDesignModel from './advanced/system-design-playground/model.js';
import * as restSocketsConfig from './intermediate/rest-vs-websockets-lab/config.js';
import * as restSocketsModel from './intermediate/rest-vs-websockets-lab/model.js';
import * as webSecurityConfig from './advanced/web-security-cors-csrf/config.js';
import * as webSecurityModel from './advanced/web-security-cors-csrf/model.js';

const INTERACTIVE_MODULES = [
  { config: htmlConfig, model: htmlModel },
  { config: cssConfig, model: cssModel },
  { config: javascriptConfig, model: javascriptModel },
  { config: reactConfig, model: reactModel },
  { config: apiConfig, model: apiModel },
  { config: authenticationConfig, model: authenticationModel },
  { config: mernConfig, model: mernModel },
  { config: dockerConfig, model: dockerModel },
  { config: cicdConfig, model: cicdModel },
  { config: systemDesignConfig, model: systemDesignModel },
  { config: restSocketsConfig, model: restSocketsModel },
  { config: webSecurityConfig, model: webSecurityModel },
];

export const WEB_DEVELOPMENT_MODULES = [
  { config: cachingConfig, model: cachingModel },
  ...INTERACTIVE_MODULES,
];

export const WEB_DEVELOPMENT_TOPICS = WEB_DEVELOPMENT_MODULES.map(({ config }) => ({
  ...config.CONFIG,
  realLifeExample:
    config.CONFIG.realLifeExample ||
    REAL_LIFE_EXAMPLES[config.CONFIG.id] ||
    config.CONFIG.analogy,
})).sort((first, second) => first.order - second.order);

export const DEFAULT_PARAMS = Object.fromEntries(
  WEB_DEVELOPMENT_MODULES.map(({ config }) => [
    config.CONFIG.id,
    config.DEFAULT_PARAMS,
  ])
);

const MODEL_MAP = Object.fromEntries(
  WEB_DEVELOPMENT_MODULES.map(({ config, model }) => [
    config.CONFIG.id,
    model.computeModel,
  ])
);

export function computeWebDevelopmentModel(moduleId, params, language = 'en') {
  const compute = MODEL_MAP[moduleId];
  if (!compute) {
    throw new Error(`Unknown Web Development module: ${moduleId}`);
  }
  return compute(params, language);
}

export const LAZY_CANVAS_2D = {
  'caching-load-balancing': lazy(() =>
    import('./beginner/caching-load-balancing/Canvas2D.jsx')
  ),
  ...Object.fromEntries(
    INTERACTIVE_MODULES.map(({ config }) => [
      config.CONFIG.id,
      lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
    ])
  ),
  'rest-vs-websockets-lab': lazy(() => import('./shared/WebTopicCanvas2D.jsx')),
  'web-security-cors-csrf': lazy(() => import('./shared/WebTopicCanvas2D.jsx')),
};

export const LAZY_SCENE_3D = {
  'caching-load-balancing': lazy(() =>
    import('./beginner/caching-load-balancing/Scene3D.jsx')
  ),
  ...Object.fromEntries(
    INTERACTIVE_MODULES.map(({ config }) => [
      config.CONFIG.id,
      lazy(() => import('../shared/InteractiveScene3D.jsx')),
    ])
  ),
  'rest-vs-websockets-lab': lazy(() => import('./shared/WebTopicScene3D.jsx')),
  'web-security-cors-csrf': lazy(() => import('./shared/WebTopicScene3D.jsx')),
};
