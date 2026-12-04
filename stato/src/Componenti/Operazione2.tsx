import React, { useState } from "react";

import { useDispatch } from "react-redux";

import { useSelector } from "react-redux";

import { SaldoAttuale } from "./SaldoAttuale";

const verde: any = {
    backgroundColor: 'cyan',
    width: '80%',
    color: 'cyan'
}

type Utente = {
    tipologia: number
}

export const Operazione2 = ({ tipologia }: Utente) => {

    const [importo, setImporto] = useState<number>(0);

    const opDispatch = useDispatch()

    const saldo = useSelector(
        (statolettodalloStore: any) => statolettodalloStore
    )

    return <div style={verde}>
        <h2>Componente per effettuare un'operazione sulla carta</h2>

        <label htmlFor="">Importo da: {tipologia === 0 ? "prelevare" : 'versare'}</label>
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

                    let Saldonuovo = 0

                    if (tipologia === 0) {
                        if ((saldo - importo) < 0) {
                            alert("Attenzione fondi non disponibili");
                            return
                        }
                        else {
                           Saldonuovo= saldo - importo
                        }
                    }
                    else {
                        if ((saldo + importo) > 500) {
                            alert("Attenzione troppi fondi su carta");
                            return
                        }
                        else {
                            Saldonuovo= saldo + importo
                        }
                    }

                    opDispatch(
                        {
                            type: "NUOVO",
                            nuovoSaldo: Saldonuovo
                        }
                    )
                }
            }

        >Conferma {tipologia === 0 ? "prelevamento" : 'versamento'}</button>
        <SaldoAttuale></SaldoAttuale>
    </div>

}