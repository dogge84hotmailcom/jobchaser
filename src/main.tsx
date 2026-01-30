import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/index.css'
import App from './App'

console.log("Testar jobchaser")
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  
  </StrictMode>,
)
