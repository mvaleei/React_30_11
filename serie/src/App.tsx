
import { Anagrafica } from './Componenti/Anagrafica'

import { Padre } from './Componenti/Gerarchie/AltoVersoBasso/Padre'

import { Father } from './Componenti/Gerarchie/BassoVersoAlto/Father'

//import './App.css'

function App() {


  return (
    <div>
      <Father></Father>
      <Padre></Padre>
      <br />
      <Anagrafica></Anagrafica>
    </div>
  )
}

export default App
