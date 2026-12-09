import SystemsCanvas2D from '../../../shared/systems/SystemsCanvas2D.jsx';
import { computeModel } from './model.js';

export default function CachingLoadBalancingCanvas(props) {
  return <SystemsCanvas2D {...props} kind="caching" computeModel={computeModel} />;
}
