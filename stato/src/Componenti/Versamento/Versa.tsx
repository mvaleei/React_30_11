import React, { useState } from "react";

import { useDispatch } from "react-redux";

const grigio: any = {
    backgroundColor: 'grey',
    width: '80%',
    color: 'yellow'
}


export const Versa = () => {


    const versaDispatch = useDispatch()


    const [importo, setImporto] = useState<number>(0);
    return (
        <div style={grigio}>
            <h2>Componente per il versamento</h2>
            <label htmlFor="">Digita limporto da versare</label>
            <input
                type="number"
                onChange={
                    (testo: any) => {
                        setImporto(parseInt(testo.target.value))
                    }
                }
            /> <span>{importo}</span>
            <button
                onClick={
                    () => {
                        versaDispatch(
                            {
                                type: "VERSA",
                                importDaVersare: importo
                            }
                        )
                    }
                }
            >Conferma versamento</button>
        </div>
    )
}