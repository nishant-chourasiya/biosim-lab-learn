import { createWebTopic } from '../../shared/createWebTopic.js';
import { WEB_TOPIC_DEFINITIONS } from '../../shared/topics.js';

const topic = createWebTopic(WEB_TOPIC_DEFINITIONS['react-component-builder']);

export const CONFIG = topic.CONFIG;
export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
