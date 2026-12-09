import { computeWebTopicModel } from '../../shared/computeWebTopicModel.js';

export function computeModel(params, language = 'en') {
  return computeWebTopicModel('web-security-cors-csrf', params, language);
}
