import { computeWebTopicModel } from '../../shared/computeWebTopicModel.js';

export function computeModel(params, language = 'en') {
  return computeWebTopicModel('rest-vs-websockets-lab', params, language);
}
