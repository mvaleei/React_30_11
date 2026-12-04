import React, { useState } from "react";

import { useDispatch } from "react-redux";

const verde: any = {
    backgroundColor: 'green',
    width: '80%',
    color: 'cyan'
}

type Utente = {
    tipologia: number
}

export const Operazione = ({ tipologia }: Utente) => {

    const [importo, setImporto] = useState<number>(0);

    const opDispatch = useDispatch()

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
                    const azionePreleva: any = {
                        type: "PRELEVA",
                        importoDaPrelevare: importo
                    }
                    const azioneVersa: any = {
                        type: "VERSA",
                        importDaVersare: importo
                    }

                    if (tipologia == 0) {
                        opDispatch(azionePreleva)
                    }
                    else {
                        opDispatch(azioneVersa)
                    }


                }
            }

        >Conferma {tipologia === 0 ? "prelevamento" : 'versamento'}</button>
    </div>

}