import { useState } from 'react'

function FAQItem({ pregunta, respuesta }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="faq-item">
      <div className="faq-question">
        <p>{pregunta}</p>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>
      {isOpen && <p className="faq-answer">{respuesta}</p>}
    </div>
  )
}

export default FAQItem
