import { lazy } from 'react';
import * as equilibriumConfig from './chemical-equilibrium/config.js';
import * as equilibriumModel from './chemical-equilibrium/model.js';
import * as kineticsConfig from './chemical-kinetics/config.js';
import * as kineticsModel from './chemical-kinetics/model.js';
import * as ionicConfig from './ionic-equilibrium-ph/config.js';
import * as ionicModel from './ionic-equilibrium-ph/model.js';
import * as titrationConfig from './acid-base-titration/config.js';
import * as titrationModel from './acid-base-titration/model.js';
import * as organicConfig from './organic-compound-id/config.js';
import * as organicModel from './organic-compound-id/model.js';
import * as reactionConfig from './chemical-reaction-predictor/config.js';
import * as reactionModel from './chemical-reaction-predictor/model.js';
import * as electrochemistryConfig from './electrochemistry-lab/config.js';
import * as electrochemistryModel from './electrochemistry-lab/model.js';
import * as spectroscopyConfig from './spectroscopy-ir-nmr-uv/config.js';
import * as spectroscopyModel from './spectroscopy-ir-nmr-uv/model.js';

export const CHEMISTRY_MODULES = [
  { config: equilibriumConfig, model: equilibriumModel },
  { config: kineticsConfig, model: kineticsModel },
  { config: ionicConfig, model: ionicModel },
  { config: titrationConfig, model: titrationModel },
  { config: organicConfig, model: organicModel },
  { config: reactionConfig, model: reactionModel },
  { config: electrochemistryConfig, model: electrochemistryModel },
  { config: spectroscopyConfig, model: spectroscopyModel },
];

export const CHEMISTRY_TOPICS = CHEMISTRY_MODULES.map(
  (module) => module.config.CONFIG
).sort((first, second) => first.order - second.order);

export const DEFAULT_PARAMS = Object.fromEntries(
  CHEMISTRY_MODULES.map(({ config }) => [
    config.CONFIG.id,
    config.DEFAULT_PARAMS,
  ])
);

const MODEL_MAP = Object.fromEntries(
  CHEMISTRY_MODULES.map(({ config, model }) => [
    config.CONFIG.id,
    model.computeModel,
  ])
);

export function computeChemistryModel(moduleId, params, language = 'en') {
  const compute = MODEL_MAP[moduleId];
  if (!compute) {
    throw new Error(`Unknown Chemistry module: ${moduleId}`);
  }
  return compute(params, language);
}

export const LAZY_CANVAS_2D = {
  'acid-base-titration': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'organic-compound-id': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'chemical-reaction-predictor': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'electrochemistry-lab': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'spectroscopy-ir-nmr-uv': lazy(() => import('../shared/InteractiveCanvas2D.jsx')),
  'chemical-equilibrium': lazy(() => import('./chemical-equilibrium/Canvas2D.jsx')),
  'chemical-kinetics': lazy(() => import('./chemical-kinetics/Canvas2D.jsx')),
  'ionic-equilibrium-ph': lazy(() => import('./ionic-equilibrium-ph/Canvas2D.jsx')),
};

export const LAZY_SCENE_3D = {
  'acid-base-titration': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'organic-compound-id': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'chemical-reaction-predictor': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'electrochemistry-lab': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'spectroscopy-ir-nmr-uv': lazy(() => import('../shared/InteractiveScene3D.jsx')),
  'chemical-equilibrium': lazy(() => import('./chemical-equilibrium/Scene3D.jsx')),
  'chemical-kinetics': lazy(() => import('./chemical-kinetics/Scene3D.jsx')),
  'ionic-equilibrium-ph': lazy(() => import('./ionic-equilibrium-ph/Scene3D.jsx')),
};
