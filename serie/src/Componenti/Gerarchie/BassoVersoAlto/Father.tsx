import React, { useState } from "react";

import { Son } from "./Son";

const verde: any = {
    backgroundColor: "orange",
    width: '80%'
}


export const Father = () => {

    const [lavoroRicevuto, setLavoroRicevuto] = useState<string>("");


    const [anniRicevuti, setAnniRicevuti] = useState<number>(0)

    return (
        <div style={verde}>
            <h2>Sono il componente padre che riceve info dal figlio</h2>
            <Son
                funzioneAggiorna={setLavoroRicevuto}
                funzioneAnni={setAnniRicevuti}
            ></Son>
            <h2>Dal componente figlio ho ricevuto il seguente lavoro: {lavoroRicevuto}</h2>
            <br />

            <h2>Dal componente figlio ricevo i seguenti anni: {anniRicevuti}</h2>

            <br />
        </div>
    )
}