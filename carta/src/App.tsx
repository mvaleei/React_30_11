
import { useState } from 'react'
import './App.css'
import { Saldo } from './Componenti/Saldo'
import { Operazione } from './Componenti/Operazione'

function App() {


  const [importo, setImporto] = useState<number>(300)



  return (

    <div>
      <h1>Progetto per la gestione di una carta bancomat</h1>

      <span>$ </span><Saldo importoSaldo={importo}></Saldo>
      <br />
      <br />

      <Operazione
        utente={0}
        valoreSaldo={importo}
        metodoCalcoloSaldo={setImporto}
      ></Operazione>
      <br />

      <Operazione
        utente={1}
        valoreSaldo={importo}
        metodoCalcoloSaldo={setImporto}
      ></Operazione>
      <br />

      <Operazione
        utente={2}
        valoreSaldo={importo}
        metodoCalcoloSaldo={setImporto}
      ></Operazione>



    </div>


  )
}

export default App
