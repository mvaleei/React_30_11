import React from "react";

import { useSelector } from "react-redux";
import { Visita } from "./Incrementa";

const rosso: any = {
    backgroundColor: 'red',
    width: '10%',
    color: 'white'
}


export const Incrementa = () => {

    //leggiamo il numero di visite dallo state (store centrale)
    const contatore: number = useSelector(
        (statoLetto: any) => statoLetto.ContatoreVisite
    )


    return (
        <div style={rosso}>
            <h3>Numero di visite: {contatore}</h3>
            <Visita></Visita>
        </div>
    )
}