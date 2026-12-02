import React, { useState } from "react";

import { Saldo } from "./Saldo";

interface ricezione {
    valoreSaldo: number,
    metodoCalcoloSaldo: (nuovoSaldo: number) => void
    utente: number       //  = utente che preleva   |   1= utente che versa   | 2 = utente che preleva liberamente
}



export const Operazione = ({ valoreSaldo, metodoCalcoloSaldo, utente }: ricezione) => {

    const [importo, setImporto] = useState<number>(0)


    return (
        <div>

            <label htmlFor="">Importo da  {utente !== 1 ? "prelevare" : "versare"}</label>
            <input
                type="number"
                onChange={
                    (valore: any) => {
                        setImporto(parseInt(valore.target.value));
                    }
                }
            /> <span>{importo}</span>
            <button

                onClick={
                    () => {
                        switch (utente) {
                            case 0:

                                if ((valoreSaldo - importo) < 0) {
                                    alert("Attenzione, fondi non disponibili");
                                }
                                else {
                                    metodoCalcoloSaldo(valoreSaldo - importo);
                                }
                                break;
                            case 1:
                                if ((valoreSaldo + importo) > 500) {
                                    alert("Attenzione, troppi fondi su carta");
                                }
                                else {
                                    metodoCalcoloSaldo(valoreSaldo + importo);
                                }
                                break;
                            case 2:
                                metodoCalcoloSaldo(valoreSaldo - importo);
                                break;

                        }



                    }
                }

            >Conferma {utente !== 1 ? "prelievo" : "versamento"}</button>
            {
                utente !== 2 ? <span>Saldo attuale: <Saldo importoSaldo={valoreSaldo}></Saldo></span> : <></>
            }



        </div>
    )
}