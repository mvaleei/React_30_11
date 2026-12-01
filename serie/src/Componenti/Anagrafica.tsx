import React, { useState } from "react";

import type { IPersona } from "../Interfacce/IPersona";

const celeste: any = {
    backgroundColor: 'cyan'
}



export const Anagrafica = () => {

    const [visualizza, setVisualizza] = useState<boolean>(false)  //gestisco lo stato della variabile di tipo boolean


    var Peoples: Array<IPersona> = [
        {
            id: 1,
            nominativo: "Mario Rossi",
            citta: "Milano",
            interno: true
        },
        {
            id: 2,
            nominativo: "Angelo Bianchi",
            citta: "Pescara",
            interno: false
        },
        {
            id: 3,
            nominativo: "Paolo Verdi",
            citta: "Bari",
            interno: true
        }
    ]

    return (
        <div style={celeste}>
            <h2>Componente per la gestione degli array</h2>
            <h3>Numero di persone presenti nell'angrafica: {Peoples.length}</h3>


            <ul>
                {
                    Peoples.map(
                        (dati: IPersona) => {
                            return (
                                <li>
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
                            )
                        }
                    )
                }

            </ul>

        </div >
    )

}
