import { useState } from 'react'

const MIN_VOTOS = 0
const MAX_VOTOS = 10

function VoteSystem() {
  const [votos, setVotos] = useState(0)

  const handleIncrement = () => {
    if (votos < MAX_VOTOS) setVotos(votos + 1)
  }

  const handleDecrement = () => {
    if (votos > MIN_VOTOS) setVotos(votos - 1)
  }

  return (
    <div className="vote-system">
      <h3>Sistema de Votos</h3>
      <p className="vote-count">{votos} / {MAX_VOTOS}</p>
      <div className="vote-buttons">
        <button onClick={handleDecrement} disabled={votos === MIN_VOTOS}>-</button>
        <button onClick={handleIncrement} disabled={votos === MAX_VOTOS}>+</button>
      </div>
    </div>
  )
}

export default VoteSystem
