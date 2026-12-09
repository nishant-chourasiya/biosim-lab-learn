import { computeInteractiveModel } from '../../shared/computeInteractiveModel.js';

export function computeModel(params, language = 'en') {
  return computeInteractiveModel('networking-packet-flow', params, language);
}
