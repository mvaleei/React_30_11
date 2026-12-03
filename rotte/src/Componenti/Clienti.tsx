import React from "react";

import { useParams } from 'react-router-dom'

import { useNavigate } from "react-router-dom";

const verde: any = {
    backgroundColor: 'green',
    width: '80%'
}


export const Clienti = () => {

    const navigate = useNavigate()
    const { nomeCliente } = useParams()
    const { fatturato } = useParams()

    return (
        <div style={verde}>
            <h2>Sono il componente per la gestione dei clienti</h2>
            <div>Il nome del cliente ricevuto mediante regola di routing è: {nomeCliente}</div>
            <div>Il fatturato ricevuto mediante regola di routing è: {fatturato}</div>
            <button
                onClick={
                    () => {
                        navigate('/fatture')
                    }
                }
            >Vai alle fatture</button>
        </div>
    )
}