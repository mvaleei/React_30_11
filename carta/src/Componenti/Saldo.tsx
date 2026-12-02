import React from "react";



type Importo = {
    importoSaldo: number
}


export const Saldo = ({ importoSaldo }: Importo) => {
    return <span>{importoSaldo}</span>
}