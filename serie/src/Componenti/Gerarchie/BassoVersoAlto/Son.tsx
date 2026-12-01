import React, { useState } from "react";


const verde: any = {
    backgroundColor: "green",
    width: '80%'
}

interface ricezione {
    funzioneAggiorna: (lavoro: string) => void,
    funzioneAnni: (anniDaInviare: number) => void
}


export const Son = ({ funzioneAggiorna, funzioneAnni }: ricezione) => {

    const [job, setJob] = useState<string>("");

    const [anni, setAnni] = useState<number>(0)

    return (
        <div style={verde}>
            <h3>Sono il componente figlio che invia info al padre</h3>
            <label htmlFor="">Digita il tuo lavoro</label>
            <input
                type="text"
                onChange={
                    (scritto: any) => {
                        setJob(scritto.target.value)
                    }
                }
            />  <span>{job}</span>
            <button
                onClick={
                    () => {
                        //alert("Mi preparo ad inviare info al padre")
                        funzioneAggiorna(job);
                    }
                }
            >Invia info al padre</button>

            <br />
            <label htmlFor="">Digita i tuoi anni</label>
            <input
                type="number"
                onChange={
                    (testo: any) => {
                        setAnni(testo.target.value);

                    }
                }
            />
            <span>{anni}</span>
            <button
                onClick={
                    () => {
                        funzioneAnni(anni);
                    }
                }
            >Invia anni al padre</button>

            <br />

            <button
                onClick={
                    () => {
                        funzioneAnni(anni);
                        funzioneAggiorna(job);
                    }
                }
            >Invia tutti i dati al padre</button>

            <br />
        </div>
    )
}