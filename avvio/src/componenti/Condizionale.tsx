import React from "react";


type tipo = {
    scelta: any
}

const stile: any = {
    backgroundColor: 'red',
    color: 'white'
}

export const Condizione = ({ scelta }: tipo) => {

    let tipoTag: any

    switch (scelta) {
        case "H1":
            tipoTag = <h1>Sono un tag  di tipo H1</h1>
            break;
        case "H2":
            tipoTag = <h2>Sono un tag  di tipo H2</h2>
            break;
        case "H3":
            tipoTag = <h3>Sono un tag  di tipo H3</h3>
            break;
    }


    return (
        <div style={stile}>
            Oggetto restituito:  {scelta} <br />
            {tipoTag}
        </div>
    )
}