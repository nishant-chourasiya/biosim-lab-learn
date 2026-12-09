import { computeInteractiveModel } from '../../shared/computeInteractiveModel.js';

export function computeModel(params, language = 'en') {
  return computeInteractiveModel('acid-base-titration', params, language);
}
