import React from "react";


import { Clienti } from "./Clienti";
import { Fatture } from "./Fatture";
import { Magazzino } from "./Magazzino";

import { Inserisci } from "./Fatturazione/Inserisci";
import { ListaFatture } from "./Fatturazione/ListaFatture";

import { PrivateAuth } from "../Auth/privateAuth";

import { Login } from "./Login";

import {
    BrowserRouter,   // il tag che incapsula tutta la logica di routing
    Routes,           //che identifica la posizioni in cui verranno innestati i componenti
    Route,             //regola di routing  dato un url -> innesto il rispettivo componente
    Link                //tag per creare i compoentni lato client
} from 'react-router-dom'

const cyan: any = {
    backgroundColor: 'cyan',
    width: '80%',
    height: '600px'
}


export const Master = () => {

    return (
        <div style={cyan}>
            <h1>Sono il componente master</h1>


            <BrowserRouter>

                <nav>
                    <Link to='/clienti/Clarabella spa/125000'>Pagina dei clienti</Link>  <br />
                    <Link to='/magazzino?citta=Parma&metriquadrati=5500'>Pagina del magazzino</Link>  <br />
                    <Link to='/fatture'>Pagina delle fatture</Link>  <br />
                    <Link to='/login'>LOG IN</Link>  <br />
                </nav>

                <h2>Dopo questo tag, verranno innestati i componenti richiesti</h2>
                <Routes>
                    <Route path="clienti/:nomeCliente/:fatturato" element={<Clienti></Clienti>}></Route>
                    <Route path="magazzino" element={<Magazzino></Magazzino>}></Route>



                    <Route path="fatture" element={
                        <PrivateAuth>
                            <Fatture></Fatture>
                        </PrivateAuth>
                    }>
                        <Route path="listato" element={<ListaFatture></ListaFatture>}></Route>
                        <Route path="inserisci" element={<Inserisci></Inserisci>}></Route>
                    </Route>




                    <Route path="login" element={<Login></Login>}></Route>
                </Routes>


            </BrowserRouter>


        </div>
    )
}