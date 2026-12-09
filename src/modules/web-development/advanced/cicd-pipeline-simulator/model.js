import { computeWebTopicModel } from '../../shared/computeWebTopicModel.js';

export const computeModel = (params, language) =>
  computeWebTopicModel('cicd-pipeline-simulator', params, language);
