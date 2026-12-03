import React, { use } from "react";


//modulo per leggere il valore dello state dallo store centrale
import { useSelector } from "react-redux";

const colore: any = {
    backgroundColor: 'green',
    color:'white'
}


export const SaldoAttuale = () => {

    //leggo il valore dallo state
    const saldoLetto = useSelector(
        (statolettodalloStore: any) => statolettodalloStore
    )


    return <span style={colore}>{saldoLetto}</span>
}