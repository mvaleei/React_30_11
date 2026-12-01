import React, { useState } from "react";


const giallo: any = {
    backgroundColor: 'yellow'
}


export const Area = () => {

    const [Base, setBase] = useState<number>(0)
    const [Altezza, setAltezza] = useState<number>(0)
    const [risultato, setRisultato] = useState<string>("")

    const [divisore, setDivisore] = useState<number>(0)

    return (
        <div style={giallo}>
            <table>
                <tr>
                    <td><label htmlFor="">Altezza figura</label></td>
                    <td>
                        <input
                            type="number"
                            onChange={
                                (datoBase) => {
                                    setBase(parseInt(datoBase.target.value))
                                }
                            }
                        />  <span>{Base}</span>
                    </td>
                </tr>
                <tr>
                    <td><label htmlFor="">Base figura</label></td>
                    <td>
                        <input
                            type="number"
                            onChange={
                                (datoAltezza: any) => {
                                    setAltezza(datoAltezza.target.value)
                                }
                            }
                        />  <span>{Altezza}</span>
                    </td>
                </tr>
                <tr>
                    <td><label htmlFor="">Tipo figura</label></td>
                    <td>
                        <select onChange={
                            (fig: any) => {
                                setDivisore(fig.target.value)
                            }
                        }
                        >
                            <option value="">Seleziona la figura</option>
                            <option value="1">Rettangolo</option>
                            <option value="2">Triangolo</option>
                        </select>  {divisore}
                    </td>
                </tr>
                <tr>
                    <td>
                        <button
                            onClick={
                                () => {
                                    let valoreArea: number = Base * Altezza / divisore
                                    setRisultato("Il calcolo dell’area è: " + valoreArea)

                                }
                            }
                        >Calcola Area</button>
                    </td>
                </tr>
                <tr>
                    <td>{risultato}</td>
                </tr>
            </table>
        </div>
    )
}