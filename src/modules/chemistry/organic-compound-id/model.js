import { computeInteractiveModel } from '../../shared/computeInteractiveModel.js';

export function computeModel(params, language = 'en') {
  return computeInteractiveModel('organic-compound-id', params, language);
}
