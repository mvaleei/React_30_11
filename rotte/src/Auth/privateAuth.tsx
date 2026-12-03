import React, { type JSX } from "react";

import { Navigate } from 'react-router-dom'

export const PrivateAuth = ({ children }: { children: JSX.Element }) => {


    //variabile che verrà gestita contattando il backend
    //o qualsiasi altra forma di controllo dell'autenticaiozne
    let isAuthentication: boolean = true

    //codice controllare le policy ed eventualmente cambiare il valore alla variabile sopra


    //decido se innestare il componente richiesto o dirottare verso il login
    if (!isAuthentication) {
        return (<Navigate to='/login'></Navigate>)
    }
    else {
        return children
    }

}