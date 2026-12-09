import { lazy } from 'react';
import { REAL_LIFE_EXAMPLES } from '../../data/realLifeExamples.js';
import * as indexingConfig from './intermediate/db-indexing-queries/config.js';
import * as indexingModel from './intermediate/db-indexing-queries/model.js';
import * as transactionsConfig from './advanced/db-transactions-locks/config.js';
import * as transactionsModel from './advanced/db-transactions-locks/model.js';
import * as structuresConfig from './data-structures-visualizer/config.js';
import * as structuresModel from './data-structures-visualizer/model.js';
import * as osConfig from './os-scheduler-memory/config.js';
import * as osModel from './os-scheduler-memory/model.js';
import * as networkingConfig from './networking-packet-flow/config.js';
import * as networkingModel from './networking-packet-flow/model.js';
import * as queryConfig from './database-query-practice/config.js';
import * as queryModel from './database-query-practice/model.js';
import * as compilerConfig from './compiler-design-simulator/config.js';
import * as compilerModel from './compiler-design-simulator/model.js';
import * as mlConfig from './ai-ml-playground/config.js';
import * as mlModel from './ai-ml-playground/model.js';
import * as sortingConfig from './sorting-pathfinding-visualizer/config.js';
import * as sortingModel from './sorting-pathfinding-visualizer/model.js';
import * as deadlockConfig from './deadlock-thread-sync/config.js';
import * as deadlockModel from './deadlock-thread-sync/model.js';

export const COMPUTER_SCIENCE_MODULES = [
  { config: indexingConfig, model: indexingModel },
  { config: transactionsConfig, model: transactionsModel },
  { config: structuresConfig, model: structuresModel },
  { config: osConfig, model: osModel },
  { config: networkingConfig, model: networkingModel },
  { config: queryConfig, model: queryModel },
  { config: compilerConfig, model: compilerModel },
  { config: mlConfig, model: mlModel },
  { config: sortingConfig, model: sortingModel },
  { config: deadlockConfig, model: deadlockModel },
];

export const COMPUTER_SCIENCE_TOPICS = COMPUTER_SCIENCE_MODULES.map(({ config }) => ({
  ...config.CONFIG,
  realLifeExample:
    config.CONFIG.realLifeExample ||
    REAL_LIFE_EXAMPLES[config.CONFIG.id] ||
    config.CONFIG.analogy,
})).sort((first, second) => first.order - second.order);

export const DEFAULT_PARAMS = Object.fromEntries(
  COMPUTER_SCIENCE_MODULES.map(({ config }) => [
    config.CONFIG.id,
    config.DEFAULT_PARAMS,
  ])
);

const MODEL_MAP = Object.fromEntries(
  COMPUTER_SCIENCE_MODULES.map(({ config, model }) => [
    config.CONFIG.id,
    model.computeModel,
  ])
);

export function computeComputerScienceModel(moduleId, params, language = 'en') {
  const compute = MODEL_MAP[moduleId];
  if (!compute) {
    throw new Error(`Unknown Computer Science module: ${moduleId}`);
  }
  return compute(params, language);
}

export const LAZY_CANVAS_2D = {
  'data-structures-visualizer': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'os-scheduler-memory': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'networking-packet-flow': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'database-query-practice': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'compiler-design-simulator': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'ai-ml-playground': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'sorting-pathfinding-visualizer': lazy(() => import('./shared/ComputerScienceTopicCanvas2D.jsx')),
  'deadlock-thread-sync': lazy(() => import('./shared/ComputerScienceTopicCanvas2D.jsx')),
  'db-indexing-queries': lazy(() =>
    import('./intermediate/db-indexing-queries/Canvas2D.jsx')
  ),
  'db-transactions-locks': lazy(() =>
    import('./advanced/db-transactions-locks/Canvas2D.jsx')
  ),
};

export const LAZY_SCENE_3D = {
  'data-structures-visualizer': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'os-scheduler-memory': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'networking-packet-flow': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'database-query-practice': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'compiler-design-simulator': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'ai-ml-playground': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'sorting-pathfinding-visualizer': lazy(() => import('./shared/ComputerScienceTopicScene3D.jsx')),
  'deadlock-thread-sync': lazy(() => import('./shared/ComputerScienceTopicScene3D.jsx')),
  'db-indexing-queries': lazy(() =>
    import('./intermediate/db-indexing-queries/Scene3D.jsx')
  ),
  'db-transactions-locks': lazy(() =>
    import('./advanced/db-transactions-locks/Scene3D.jsx')
  ),
};
