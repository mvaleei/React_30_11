import React from "react";


const ciano: any = {
    backgroundColor: 'cyan',
    width: '80%'
}


export const Fattura = () => {


    return (
        <table style={ciano}>
            <tr>
                <td><label htmlFor="">Data</label></td>
                <td><label htmlFor=""></label></td>
            </tr>
            <tr>
                <td><label htmlFor="">Importo</label></td>
                <td><label htmlFor=""></label></td>
            </tr>
            <tr>
                <td><label htmlFor="">Tipo prodotto</label></td>
                <td><label htmlFor=""></label></td>
            </tr>
            <tr>
                <td></td>
                <td>
                    <button>Inserisci</button>
                </td>
            </tr>
        </table>
    )
}