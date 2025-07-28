import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import VotingApp from './VoteApp/votingApp'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <VotingApp />
  </StrictMode>,
)
