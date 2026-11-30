

import React, { useState } from "react";

const celeste: any = {
    backgroundColor: "cyan"
}


export const Maschera = () => {


    //hook
    //useState -> serve ad inizializzare un oggetto nello stato del componente
    /*
    const [
        nomeOggetto,
        nomeFunzionePerAssegnareIlNuovoValore
    ] = useState<string>(valoredapreassegnare)
     */


    const [
        nome,
        setNome
    ] = useState<string>("Valore Iniziale")

    const [cognome, setCognome] = useState<string>("");

    const [anni, setAnni] = useState<number>(0)

    //var nome = "Danilo"

    const verifica = () => {
        //alert("Mi accingo a vedere i dati digitati");
        alert("Il nome è: " + nome + " il cognome è:" + cognome + " gli anni sono:" + anni);

        //nome = "Saverio";
        //setNome("Saverio");

    }

    return (
        <div style={celeste}>
            <table>
                <tr>
                    <td><label htmlFor=""></label>Nome</td>
                    <td>
                        <input
                            type="text"
                            onChange={
                                (nomeVirtuale) => {
                                    //nome="fabio"
                                    setNome(nomeVirtuale.target.value)  //agiornamento in modalità asincrona
                                    console.log(nome);
                                }
                            }
                        />  <span>{nome}</span>
                    </td>
                </tr>
                <tr>
                    <td><label htmlFor=""></label>Cognome</td>
                    <td>
                        <input
                            type="text"
                            onChange={
                                (scritto) => {
                                    setCognome(scritto.target.value)
                                }
                            }
                        /> <span>{cognome}</span>
                    </td>
                </tr>
                <tr>
                    <td><label htmlFor=""></label>Anni</td>
                    <td>
                        <input
                            type="number"
                            onChange={
                                (anniDigitati) => {
                                    setAnni(parseInt(anniDigitati.target.value))
                                }
                            }

                        />  <span>{anni}</span>
                    </td>
                </tr>
                <tr>
                    <td>
                        <button onClick={verifica}>Conferma dati</button>
                    </td>
                </tr>
            </table>
        </div>
    )
}