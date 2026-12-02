import React from "react";


import {
    Outlet,      //tag per innestare i componenti figli
    Link
} from 'react-router-dom'

const giallo: any = {
    backgroundColor: 'yellow',
    width: '80%'
}


export const Fatture = () => {

    return (
        <div style={giallo}>
            <h1>Sono il componente per la gestione delle fatture</h1>

            <nav>
                <Link to='inserisci'>Inserisci fattura</Link>
                <Link to='listato'>Lista fatture</Link>
            </nav>

            <h4>Dopo questo tag, verranno innestati i componenti figli di fatture</h4>
            <Outlet></Outlet>
            <br /><br />
        </div>
    )
}