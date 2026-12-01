import React, { useState } from "react";

import type { IPersona } from "../../../Interfacce/IPersona";

interface personaRicevuta {
    people: IPersona
}


export const Dettaglio = ({ people: dati }: personaRicevuta) => {


    const [visualizza, setVisualizza] = useState<boolean>(false)

    return <li>
        {dati.id} -
        <button
            onClick={
                () => {
                    setVisualizza(!visualizza);
                }
            }
        >{visualizza ? "Nascondi" : "Visualizza"}  </button>

        {
            visualizza ? <span>
                {dati.nominativo} -
                {dati.citta} -
                {dati.interno ? "Interno" : "Collaboratore esterno"}
            </span>
                :
                <label htmlFor=""></label>
        }

    </li>
}