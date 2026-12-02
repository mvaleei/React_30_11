import React from "react";

const verde: any = {
    backgroundColor: 'green',
    width: '80%'
}

interface IFattura {
    numero: number,
    cliente: string,
    descrizione: string
}


export const ListaFatture = () => {

    let contabilita: Array<IFattura> = [
        {
            numero: 1,
            cliente: "Giorgio Gialli",
            descrizione: "Portatile"
        },
        {
            numero: 2,
            cliente: "Armando Filesi",
            descrizione: "Monitor"
        },
    ]

    return (
        <div style={verde}>
            <h2>Sono il componente per la lista delle fatture</h2>
            <ul>
                {
                    contabilita.map(
                        (f: IFattura) => {
                            return <li key={f.numero}>{f.numero} - {f.cliente} - {f.descrizione}</li>
                        }
                    )
                }
            </ul>

        </div>
    )
}