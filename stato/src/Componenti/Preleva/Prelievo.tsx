import React, { useState } from "react";

import { SaldoAttuale } from "../SaldoAttuale";

import { useDispatch } from "react-redux";

const celeste: any = {
    backgroundColor: 'cyan',
    width: '80%'
}


export const Prelievo = () => {

    const prelevaDispatch = useDispatch()

    const [importo, setImporto] = useState<number>(0)

    return (
        <div style={celeste}>
            <h2>Sono il componente per effettuare il prelievo</h2>
            <label htmlFor="">Inserisci imporo</label>
            <input
                type="number"
                onChange={
                    (testo: any) => {
                        setImporto(parseInt(testo.target.value));
                    }
                }
            /> <span>{importo}</span>
            <button
                onClick={
                    () => {                        
                        prelevaDispatch(
                            {
                                type: "PRELEVA",
                                importoDaPrelevare: importo
                            }
                        )                            
                    }
                }
            >Conferma prelievo</button>
            <SaldoAttuale></SaldoAttuale>
        </div>
    )
}

