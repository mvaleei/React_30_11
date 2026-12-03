import React from "react";

import {useSearchParams} from 'react-router-dom'

const grigio: any = {
    backgroundColor: 'grey',
    width:'80%'
}


export const Magazzino = () => {

    const [useSearch] =useSearchParams()

    return (
        <div style={grigio}>
            <h1>Sono il componente per la gestione del magazzino</h1>
            <h2>La città del magazzino ricevuta mediante querystring é: {useSearch.get('citta')}</h2>
            <h2>I metri quadri ricevuti mediante querystring sono: {useSearch.get('metriquadrati')}</h2>
        </div>
    )
}