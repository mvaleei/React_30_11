//accorpare più reducers


import ListaSpesa from "./ListaSpesa";
import ContatoreVisite from "./visite";


//importo il vero "accorpatore dei vari reducers"
import {combineReducers} from 'redux'

//combino tutti iredcuers in uno solo
export default combineReducers(
    {
        ListaSpesa,
        ContatoreVisite     //Conta:ContatoreVisite
    }
)
