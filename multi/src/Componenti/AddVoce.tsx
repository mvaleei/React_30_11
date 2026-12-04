import React, { useState } from "react";

import { useDispatch } from "react-redux";

const colore: any = {
    backgroundColor: 'brown',
    width: '100%',
    color: 'cyan'
}

export const AddVoce = () => {


    const [voice, setVoice] = useState<string>("")

    const nuova = useDispatch()

    return (
        <div style={colore}>
            <h2>Aggiunta voce nella lista della spesa</h2>
            <table>
                <tr>
                    <td><label htmlFor="">Descrizione prodotto</label></td>
                    <td>
                        <input
                            type="text"
                            onChange={
                                (testo: any) => {
                                    setVoice(testo.target.value)
                                }
                            }
                        /> <span>{voice}</span>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <button
                            onClick={
                                () => {
                                    nuova(
                                        {
                                            type: "NUOVA",
                                            descrizione: voice
                                        }
                                    )
                                }
                            }
                        >Conferma</button>
                    </td>
                </tr>
            </table>
        </div>
    )
}