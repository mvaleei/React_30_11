import React from "react";

import { Prelievo } from "./Preleva/Prelievo";

const giallo: any = {
    backgroundColor: 'yellow',
    width: '80%'
}


export const Operaio = () => {
    return (
        <div style={giallo}>
            <h2>Sono il componente dell'area riservata all'operaio</h2>
            <Prelievo></Prelievo>
            <br />
        </div>
    )
}

