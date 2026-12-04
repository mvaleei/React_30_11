import React from "react";

import { useSelector } from "react-redux";

import { useDispatch } from "react-redux";

const verde: any = {
    backgroundColor: 'green',
    color: 'yellow'
}


export const Listaspesa = () => {


    const lista: Array<string> = useSelector(
        (statoLetto: any) => statoLetto.ListaSpesa
    )

    const cancellaDispatch = useDispatch()

    return (
        <div style={verde}>
            <h2>Lista della spesa da effettuare</h2>
            <ol>
                {
                    lista.map(
                        (voce: string, indice: number) => {
                            return <li key={indice}>
                                <span>{voce}</span>
                                <button
                                    onClick={
                                        () => {
                                            cancellaDispatch(
                                                {
                                                    type: "CANCELLA",
                                                    voce: voce
                                                }
                                            )
                                        }
                                    }
                                >X</button>
                            </li>
                        }
                    )
                }
            </ol>
        </div>
    )
}