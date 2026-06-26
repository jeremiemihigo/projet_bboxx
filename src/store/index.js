// third-party
import { configureStore } from '@reduxjs/toolkit';

import { ReadReponse } from 'Redux/Reponses';
import { Readbadge } from 'Redux/badget';
import { ReadUser } from 'Redux/user';
import reducers from './reducers';

// import { ReadContrat } from 'Redux/Contrat';

// ==============================|| REDUX TOOLKIT - MAIN STORE ||============================== //

const store = configureStore({
  reducer: reducers,
});

const { dispatch } = store;
dispatch(ReadUser());
dispatch(ReadReponse());
dispatch(Readbadge());

export { dispatch, store };
