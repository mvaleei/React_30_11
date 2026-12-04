
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { storeCentrale } from './Store/StoreCentrale.ts'

import { Provider } from 'react-redux'

createRoot(document.getElementById('root')!).render(

  <Provider store={storeCentrale}>
    <App />
  </Provider>
)
