import { computeWebTopicModel } from '../../shared/computeWebTopicModel.js';

export const computeModel = (params, language) =>
  computeWebTopicModel('api-integration-lab', params, language);
