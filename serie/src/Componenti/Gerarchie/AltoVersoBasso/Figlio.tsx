import React from "react";

const ciano: any = {
    backgroundColor: 'cyan',
    width: '85%'
}


interface datiRicevuti {
    cittaRicevuta: string,
    nome?: string
}

export const Figlio = ({ cittaRicevuta, nome }: datiRicevuti) => {
    return (
        <div style={ciano}>
            <h2>Sono il componente figlio che riceve info dal padre</h2>
            <h3>Dal componente padre ho ricevuto la seguente città: {cittaRicevuta}</h3>
            <h3>Dal componente padre ho ricevuto il nome: {nome}</h3>
        </div>
    )
}