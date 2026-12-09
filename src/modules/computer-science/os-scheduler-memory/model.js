import { computeInteractiveModel } from '../../shared/computeInteractiveModel.js';

export function computeModel(params, language = 'en') {
  return computeInteractiveModel('os-scheduler-memory', params, language);
}
