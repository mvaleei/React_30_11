import React, { useState } from "react";


const giallo: any = {
    backgroundColor: 'cyan'
}


export const Area3 = () => {

    const [Base, setBase] = useState<number>(0)
    const [Altezza, setAltezza] = useState<number>(0)
    const [risultato, setRisultato] = useState<string>("")

    const [divisore, setDivisore] = useState<string>("")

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
                            <option value="Vuoto:0">Seleziona la figura</option>
                            <option value="Rettangolo:1">Rettangolo</option>
                            <option value="Triangolo:2">Triangolo</option>
                        </select>  {divisore}
                    </td>
                </tr>
                <tr>
                    <td>
                        <button
                            onClick={
                                () => {
                                    let valoreArea: number = Base * Altezza / parseInt(divisore.split(":")[1])

                                    setRisultato("Il calcolo della figura di tipo: " + divisore.split(":")[0] + " dell'area è: " + valoreArea)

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