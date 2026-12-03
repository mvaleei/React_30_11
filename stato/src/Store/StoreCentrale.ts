

//lo store centrale che gestisce lo state mmanagement
import saldoReducer from "../reducers/saldoReducer";

import { createStore } from 'redux'

//creiamo lo store centrale
export const storeCentrale = createStore(saldoReducer);