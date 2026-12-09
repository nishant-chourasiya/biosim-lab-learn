import { computeInteractiveModel } from '../../shared/computeInteractiveModel.js';

export function computeModel(params, language = 'en') {
  return computeInteractiveModel('spectroscopy-ir-nmr-uv', params, language);
}
