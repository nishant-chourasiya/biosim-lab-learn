import ChemistryCanvas2D from '../shared/ChemistryCanvas2D.jsx';
import { computeModel } from './model.js';

export default function ChemicalEquilibriumCanvas(props) {
  return <ChemistryCanvas2D {...props} kind="equilibrium" computeModel={computeModel} />;
}
