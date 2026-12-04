
import './App.css'

import { SaldoAttuale } from './Componenti/SaldoAttuale'

import { Operaio } from './Componenti/Operaio'

import { Versa } from './Componenti/Versamento/Versa'

import { Operazione } from './Componenti/Operazione'

import { Operazione2 } from './Componenti/Operazione2'

function App() {


  return (

    <div>
      <h1>Sono il componente app.tsx</h1>
      <SaldoAttuale></SaldoAttuale>
      <br /><br />

      <Operaio></Operaio>
      <br />
      <Versa></Versa>
      <br />

      <Operazione tipologia={0}></Operazione>
      <br />
      <Operazione tipologia={1}></Operazione>
      <br />

      <Operazione2 tipologia={0}></Operazione2>
      <br />
      <Operazione2 tipologia={1}></Operazione2>
      <br />

    </div>


  )
}

export default App
