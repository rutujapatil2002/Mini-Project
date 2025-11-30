import ReactDom from 'react-dom/client'
import { StrictMode } from 'react'
//import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { FilterProvider } from './Components/FilterContext.tsx'

ReactDom.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FilterProvider> 
      <App />
    </FilterProvider>
   

  </StrictMode>,
)
