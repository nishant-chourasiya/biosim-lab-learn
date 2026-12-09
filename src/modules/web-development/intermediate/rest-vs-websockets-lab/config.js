import { createWebTopic } from '../../shared/createWebTopic.js';
import { WEB_TOPIC_DEFINITIONS } from '../../shared/topics.js';

const topic = createWebTopic(WEB_TOPIC_DEFINITIONS['rest-vs-websockets-lab']);

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
