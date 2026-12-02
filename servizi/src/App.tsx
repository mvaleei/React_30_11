import { useState } from 'react'

import axios from 'axios';

import type { IUtente } from './Interfacce/IUtente';

import './App.css'

function App() {


  const [listaUtenti, setListautenti] = useState<Array<IUtente>>([])


  function loadCarico() {
    //alert("Chiamerò un servizio");
    axios.get<Array<IUtente>>(
      "https://jsonplaceholder.typicode.com/users"
    )
      .then(
        (risposta) => {
          //console.log(risposta.data);
          setListautenti(risposta.data);
        }
      )
  }

  return (
    <>
      <h1>Gestione delle chiamate ai servizi</h1>
      <button
        onClick={loadCarico}
      >Carica dati dal servizio - chiamata GET</button>
      <h2>Numero di utenti caricati dal servizio: {listaUtenti.length}</h2>
      <table>
        {
          listaUtenti.map(
            (utente: IUtente, indice: number) => {
              return <tr key={indice}>
                <td>
                  <label htmlFor="">{utente.id} - {indice}</label>
                </td>
                <td>
                  <label htmlFor=""></label>{utente.name}
                </td>
                <td>
                  <label htmlFor=""></label>{utente.username}
                </td>
                <td>
                  <label htmlFor=""></label>{utente.email}
                </td>
              </tr>
            }
          )
        }
      </table>
      <button
        onClick={
          () => {
            let newUtente: IUtente = {
              id: 999,
              name: "Pippo",
              username: "Minni",
              email: "walt@walt.it"
            }

            axios.post<IUtente>(
              "https://jsonplaceholder.typicode.com/users", newUtente
            )
              .then(
                (ricezione: any) => {
                  console.log(ricezione.data)
                }
              )

          }
        }

      >Effettua chiamata al servizio in modalità POST</button>
    </>
  )
}

export default App
