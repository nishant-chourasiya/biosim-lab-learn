import SystemsCanvas2D from '../../../shared/systems/SystemsCanvas2D.jsx';
import { computeModel } from './model.js';

export default function DatabaseIndexingCanvas(props) {
  return <SystemsCanvas2D {...props} kind="indexing" computeModel={computeModel} />;
}
