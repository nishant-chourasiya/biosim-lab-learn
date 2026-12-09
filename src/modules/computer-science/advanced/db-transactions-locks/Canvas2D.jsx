import SystemsCanvas2D from '../../../shared/systems/SystemsCanvas2D.jsx';
import { computeModel } from './model.js';

export default function DatabaseTransactionsCanvas(props) {
  return <SystemsCanvas2D {...props} kind="transactions" computeModel={computeModel} />;
}
