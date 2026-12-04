
import './App.css'

import { Incrementa } from './Componenti/VisualizzaVisite'


import { Listaspesa } from './Componenti/listaSpesa'

import { AddVoce } from './Componenti/AddVoce'

function App() {

  return (

    <div>
      <h1>Componente app.tsx</h1>
      <Incrementa></Incrementa>
      <br />
      <AddVoce></AddVoce>
      <br />
      <Listaspesa></Listaspesa>

    </div>


  )
}

export default App
