import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import Legends from './Legends'
import './Legends.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Legends />
  </StrictMode>,
)
