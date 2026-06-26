// third-party
import { combineReducers } from 'redux';

import reponse from 'Redux/Reponses';
import badge from 'Redux/badget';
import user from 'Redux/user';
import menu from './menu';

// import contrat from 'Redux/Contrat';

// ==============================|| COMBINE REDUCERS ||============================== //

const reducers = combineReducers({
  menu,
  user,
  reponse,
  badge,
});

export default reducers;
