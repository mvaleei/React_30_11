import React from "react";

import { useDispatch } from "react-redux";

const rosso: any = {
    backgroundColor: 'grey',
    width: '100%',
    color: 'yellow'
}

export const Visita = () => {

    const addVisita = useDispatch()

    return (
        <div style={rosso}>

            <button
                onClick={
                    () => {
                        addVisita(
                            {
                                type: "INCREMENTA"
                            }
                        )
                    }
                }
            >Conferma visita</button>
        </div>
    )
}