


import Semplice from './componenti/FunzioneSemplice'

import Anonima from './componenti/Anonima'

import Arrow from './componenti/Arrow'

import { Comp1, Comp3 } from './componenti/Multi'

import { Condizione } from './componenti/Condizionale'

import { Maschera } from './componenti/Maschera'

import './App.css'

function App() {

  return (
    <div>
      <Maschera></Maschera>
      <Semplice></Semplice>
      <Anonima></Anonima>
      <Arrow></Arrow>
      <Comp1></Comp1>
      <Comp3></Comp3>
      <Condizione scelta={"H1"}></Condizione>
      <Condizione scelta={"H2"}></Condizione>
      <Condizione scelta={"H3"}></Condizione>
    </div>
  )
}

export default App
