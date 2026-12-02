import React from "react";

const orange: any = {
    backgroundColor: 'orange',
    width: '80%'
}


export const Inserisci = () => {

    return (
        <div style={orange}>
            <h2>Sono il componente per l'inserimento di una nuova fattura</h2>
            <label htmlFor="">Inserisci cliente</label>
            <input type="text" />
            <button>Inserisci fattura in archivio</button>
        </div>
    )
}