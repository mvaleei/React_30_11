
import './App.css'

import { Testo } from './Componenti/Testo'
import { Fattura } from './Componenti/fattura'
import { Saldo } from './Componenti/Saldo'

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom'

const header: any = {
  backgroundColor: 'yellow',
  width: '100%',
  height: '80px'
}

const sx: any = {
  backgroundColor: 'cyan',
  width: '20%',
  height: '500px',
  float: 'left'
}

const dx: any = {
  backgroundColor: 'green',
  width: '80%',
  height: '500px',
  float: 'right'
}



function App() {

  //let colore: Boolean = true

  return (
    <>

      <BrowserRouter>

        <div style={header}>

          <div style={{ marginLeft: '50px', float: 'left', }}>
            <button style={{ width: '80px' }}>Test</button> <br />
            <button style={{ width: '80px' }}>Test</button> <br />
            <button style={{ width: '80px' }}>Test</button> <br />

          </div>
          <label style={{ marginLeft: '600px', paddingTop: '30px', display: 'block' }}>BUONA GIORNATA E SALUTI DA REACT OGGI è GIOVEDì</label>
        </div>
        <div style={sx}>

          <div>

            <Link to={'fattura'} style={{ backgroundColor: 'red' }}>Inserisci fattura</Link> <br />
            <Link to={'saldo'} style={{ backgroundColor: 'red' }}>Saldo bancario</Link> <br />
            <Link to={'/'} style={{ backgroundColor: 'red' }}>Home page</Link><br />
          </div>


        </div>
        <div style={dx}>

          <Routes>
            <Route path='/' element={<Testo></Testo>} ></Route>
            <Route path='/fattura' element={<Fattura></Fattura>} ></Route>
            <Route path='/saldo' element={<Saldo></Saldo>} ></Route>
          </Routes>

        </div>

      </BrowserRouter>

    </>
  )
}

export default App
