import { computeWebTopicModel } from '../../shared/computeWebTopicModel.js';

export const computeModel = (params, language) =>
  computeWebTopicModel('system-design-playground', params, language);
