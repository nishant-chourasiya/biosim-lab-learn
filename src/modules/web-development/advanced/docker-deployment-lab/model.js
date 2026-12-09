import { computeWebTopicModel } from '../../shared/computeWebTopicModel.js';

export const computeModel = (params, language) =>
  computeWebTopicModel('docker-deployment-lab', params, language);
