import { computeWebTopicModel } from '../../shared/computeWebTopicModel.js';

export const computeModel = (params, language) =>
  computeWebTopicModel('html-playground', params, language);
