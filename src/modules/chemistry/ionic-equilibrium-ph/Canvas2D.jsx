import ChemistryCanvas2D from '../shared/ChemistryCanvas2D.jsx';
import { computeModel } from './model.js';

export default function IonicEquilibriumCanvas(props) {
  return <ChemistryCanvas2D {...props} kind="ionic" computeModel={computeModel} />;
}
