import ChemistryScene3D from '../shared/ChemistryScene3D.jsx';
import { computeModel } from './model.js';

export default function ChemicalKineticsScene(props) {
  return <ChemistryScene3D {...props} kind="kinetics" computeModel={computeModel} />;
}
