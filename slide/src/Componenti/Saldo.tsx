import React from "react";


const verde: any = {
    backgroundColor: 'green',
    width: '80%'
}


export const Saldo = () => {


    return (
        <table style={verde}>
            <tr>
                <td><label htmlFor="">Salso al 15/5/2026</label></td>
                <td><label style={{ backgroundColor: 'blue' }}>1.200.000 euro</label></td>
            </tr>

        </table>
    )
}