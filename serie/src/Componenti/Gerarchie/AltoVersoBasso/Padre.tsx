import React, { useState } from "react";

import type { IPersona } from "../../../Interfacce/IPersona";

import { Figlio } from "./Figlio";

import { Dettaglio } from "./Dettaglio";

const brown: any = {
    backgroundColor: 'brown'
}



export const Padre = () => {

    const [citta, setCitta] = useState<string>("")

    const [visualizza, setVisualizza] = useState<boolean>(false)  //gestisco lo stato della variabile di tipo boolean


    var Peoples: Array<IPersona> = [   //property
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

    const [ufficio, setUfficio] = useState<Array<IPersona>>(Peoples)


    const [nome, setNome] = useState<string>("")
    const [city, setCity] = useState<string>("")
    const [tipo, setTipo] = useState<boolean>(true)

    return (
        <div style={brown}>
            <h2>Componente per il passaggio di dati dal padre al figlio</h2>

            <br />
            <label htmlFor="">Digita la tua città di nascita</label>
            <input
                type="text"
                onChange={
                    (testo: any) => {
                        setCitta(testo.target.value);
                    }
                }
            /> <span>{citta}</span>
            <Figlio cittaRicevuta={citta} nome="Dario"></Figlio>



            <br />
            <div>Da rivedere</div>


            <table>
                <tr>
                    <td><label htmlFor="">Nominativo</label></td>
                    <td>
                        <input
                            type="text"
                            onChange={
                                (testo: any) => {
                                    setNome(testo.target.value)
                                }
                            }
                        /> <span>{nome}</span>
                    </td>
                </tr>
                <tr>
                    <td><label htmlFor="">Citta</label></td>
                    <td>
                        <input
                            type="text"
                            onChange={
                                (testo: any) => {
                                    setCity(testo.target.value)
                                }
                            }
                        /> <span>{city}</span>
                    </td>
                </tr>
                <tr>
                    <td><label htmlFor="">Tipologia collaborazione</label></td>
                    <td>
                        <input
                            type="number"
                            onChange={
                                (testo: any) => {
                                    setTipo(parseInt(testo.target.value) === 0 ? true : false)
                                }
                            }
                        /> <span>{tipo}</span>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <button
                            onClick={
                                () => {
                                    //creo la nuova persona da inserire in archivio
                                    let newPeople: IPersona = {
                                        id: Peoples.length + 1,
                                        nominativo: nome,
                                        citta: city,
                                        interno: tipo
                                    }

                                    console.log(newPeople);

                                    //Peoples.push(newPeople);

                                    console.log(Peoples.length);
                                    console.log(Peoples);

                                    setUfficio([...ufficio, newPeople]);

                                    console.log(ufficio);
                                }
                            }
                        >Registra nuova persona</button>
                    </td>
                </tr>
            </table>

            <h3>Numero di persone presenti nell'anagrafica: {ufficio.length}</h3>



            <ul>
                {
                    ufficio.map(
                        (dati: IPersona) => {
                            return (
                                <Dettaglio people={dati}></Dettaglio>

                            )
                        }
                    )
                }

            </ul>

        </div >
    )

}
