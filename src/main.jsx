import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import FlashCard from './FlashCard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FlashCard />
  </StrictMode>,
)
