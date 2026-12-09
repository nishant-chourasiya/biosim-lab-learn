import ChemistryScene3D from '../shared/ChemistryScene3D.jsx';
import { computeModel } from './model.js';

export default function IonicEquilibriumScene(props) {
  return <ChemistryScene3D {...props} kind="ionic" computeModel={computeModel} />;
}
