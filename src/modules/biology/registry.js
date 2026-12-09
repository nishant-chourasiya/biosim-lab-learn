import { lazy } from 'react';
import { REAL_LIFE_EXAMPLES } from '../../data/realLifeExamples.js';

// Tier 1: Basic
import * as osmosisCfg from './osmosis-water-potential/config.js';
import * as osmosisModel from './osmosis-water-potential/model.js';
import * as enzymeCfg from './enzyme-kinetics/config.js';
import * as enzymeModel from './enzyme-kinetics/model.js';
import * as cellCycleCfg from './cell-cycle-division/config.js';
import * as cellCycleModel from './cell-cycle-division/model.js';
import * as popCfg from './population-growth/config.js';
import * as popModel from './population-growth/model.js';

// Tier 2: Intermediate
import * as photoCfg from './photosynthesis-calvin/config.js';
import * as photoModel from './photosynthesis-calvin/model.js';
import * as respirationCfg from './cellular-respiration-ets/config.js';
import * as respirationModel from './cellular-respiration-ets/model.js';
import * as mendelCfg from './mendelian-inheritance/config.js';
import * as mendelModel from './mendelian-inheritance/model.js';
import * as dnaCfg from './dna-replication/config.js';
import * as dnaModel from './dna-replication/model.js';
import * as txCfg from './transcription-translation/config.js';
import * as txModel from './transcription-translation/model.js';
import * as lacCfg from './lac-operon/config.js';
import * as lacModel from './lac-operon/model.js';
import * as hormoneCfg from './hormonal-feedback/config.js';
import * as hormoneModel from './hormonal-feedback/model.js';
import * as muscleCfg from './muscle-contraction/config.js';
import * as muscleModel from './muscle-contraction/model.js';
import * as breathCfg from './breathing-o2-curve/config.js';
import * as breathModel from './breathing-o2-curve/model.js';

// Tier 3: Advance
import * as neuronCfg from './neuron-action-potential/config.js';
import * as neuronModel from './neuron-action-potential/model.js';
import * as cardiacCfg from './cardiac-cycle-ecg/config.js';
import * as cardiacModel from './cardiac-cycle-ecg/model.js';
import * as nephronCfg from './nephron-osmoregulation/config.js';
import * as nephronModel from './nephron-osmoregulation/model.js';
import * as synapseCfg from './nerve-impulse-synapse/config.js';
import * as synapseModel from './nerve-impulse-synapse/model.js';

const MODULES = [
  { cfg: osmosisCfg, model: osmosisModel },
  { cfg: enzymeCfg, model: enzymeModel },
  { cfg: cellCycleCfg, model: cellCycleModel },
  { cfg: popCfg, model: popModel },
  { cfg: photoCfg, model: photoModel },
  { cfg: respirationCfg, model: respirationModel },
  { cfg: mendelCfg, model: mendelModel },
  { cfg: dnaCfg, model: dnaModel },
  { cfg: txCfg, model: txModel },
  { cfg: lacCfg, model: lacModel },
  { cfg: hormoneCfg, model: hormoneModel },
  { cfg: muscleCfg, model: muscleModel },
  { cfg: breathCfg, model: breathModel },
  { cfg: neuronCfg, model: neuronModel },
  { cfg: cardiacCfg, model: cardiacModel },
  { cfg: nephronCfg, model: nephronModel },
  { cfg: synapseCfg, model: synapseModel },
];

export const TOPICS = MODULES.map((module) => ({
  ...module.cfg.CONFIG,
  realLifeExample:
    module.cfg.CONFIG.realLifeExample ||
    REAL_LIFE_EXAMPLES[module.cfg.CONFIG.id] ||
    module.cfg.CONFIG.analogy,
})).sort((a, b) => a.order - b.order);

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export const DEFAULT_PARAMS = Object.fromEntries(
  MODULES.map((m) => [m.cfg.CONFIG.id, m.cfg.DEFAULT_PARAMS])
);

const MODEL_MAP = Object.fromEntries(
  MODULES.map((m) => [m.cfg.CONFIG.id, m.model.computeModel])
);

export function computeModuleModel(moduleId, params, lang = 'en') {
  const fn = MODEL_MAP[moduleId] || MODEL_MAP['osmosis-water-potential'];
  return fn(params || DEFAULT_PARAMS[moduleId] || {}, lang);
}

export const TIER_GROUPS = [
  {
    id: 'basic',
    title: { en: '1. Basic — Foundations', hi: '1. बुनियादी — आधारभूत जीव विज्ञान' },
    badgeColor: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30',
  },
  {
    id: 'intermediate',
    title: { en: '2. Intermediate — Pathways & Genetics', hi: '2. मध्यम — पाथवे, आनुवंशिकी व नियमन' },
    badgeColor: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/30',
  },
  {
    id: 'advance',
    title: { en: '3. Advance — Integrated Physiology', hi: '3. उच्च — एकीकृत शरीर क्रिया विज्ञान' },
    badgeColor: 'text-rose-300 bg-rose-500/10 border-rose-500/30',
  },
];

export const LAZY_CANVAS_2D = {
  'osmosis-water-potential': lazy(() => import('./osmosis-water-potential/Canvas2D')),
  'enzyme-kinetics': lazy(() => import('./enzyme-kinetics/Canvas2D')),
  'cell-cycle-division': lazy(() => import('./cell-cycle-division/Canvas2D')),
  'population-growth': lazy(() => import('./population-growth/Canvas2D')),
  'photosynthesis-calvin': lazy(() => import('./photosynthesis-calvin/Canvas2D')),
  'cellular-respiration-ets': lazy(() => import('./cellular-respiration-ets/Canvas2D.jsx')),
  'mendelian-inheritance': lazy(() => import('./mendelian-inheritance/Canvas2D')),
  'dna-replication': lazy(() => import('./dna-replication/Canvas2D')),
  'transcription-translation': lazy(() => import('./transcription-translation/Canvas2D')),
  'lac-operon': lazy(() => import('./lac-operon/Canvas2D')),
  'hormonal-feedback': lazy(() => import('./hormonal-feedback/Canvas2D')),
  'muscle-contraction': lazy(() => import('./muscle-contraction/Canvas2D')),
  'breathing-o2-curve': lazy(() => import('./breathing-o2-curve/Canvas2D')),
  'neuron-action-potential': lazy(() => import('./neuron-action-potential/Canvas2D')),
  'cardiac-cycle-ecg': lazy(() => import('./cardiac-cycle-ecg/Canvas2D')),
  'nephron-osmoregulation': lazy(() => import('./nephron-osmoregulation/Canvas2D')),
  'nerve-impulse-synapse': lazy(() => import('./nerve-impulse-synapse/Canvas2D.jsx')),
};

export const LAZY_SCENE_3D = {
  'osmosis-water-potential': lazy(() => import('./osmosis-water-potential/Scene3D')),
  'enzyme-kinetics': lazy(() => import('./enzyme-kinetics/Scene3D')),
  'cell-cycle-division': lazy(() => import('./cell-cycle-division/Scene3D')),
  'population-growth': lazy(() => import('./population-growth/Scene3D')),
  'photosynthesis-calvin': lazy(() => import('./photosynthesis-calvin/Scene3D')),
  'cellular-respiration-ets': lazy(() => import('./cellular-respiration-ets/Scene3D.jsx')),
  'mendelian-inheritance': lazy(() => import('./mendelian-inheritance/Scene3D')),
  'dna-replication': lazy(() => import('./dna-replication/Scene3D')),
  'transcription-translation': lazy(() => import('./transcription-translation/Scene3D')),
  'lac-operon': lazy(() => import('./lac-operon/Scene3D')),
  'hormonal-feedback': lazy(() => import('./hormonal-feedback/Scene3D')),
  'muscle-contraction': lazy(() => import('./muscle-contraction/Scene3D')),
  'breathing-o2-curve': lazy(() => import('./breathing-o2-curve/Scene3D')),
  'neuron-action-potential': lazy(() => import('./neuron-action-potential/Scene3D')),
  'cardiac-cycle-ecg': lazy(() => import('./cardiac-cycle-ecg/Scene3D')),
  'nephron-osmoregulation': lazy(() => import('./nephron-osmoregulation/Scene3D')),
  'nerve-impulse-synapse': lazy(() => import('./nerve-impulse-synapse/Scene3D.jsx')),
};
