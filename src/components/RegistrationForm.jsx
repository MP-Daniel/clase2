import { useState } from 'react'

function RegistrationForm() {
  const [nombre, setNombre] = useState('')
  const [especialidad, setEspecialidad] = useState('')

  return (
    <div className="registration-form">
      <h3>Registro de Estudiante</h3>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="text"
        placeholder="Especialidad"
        value={especialidad}
        onChange={(e) => setEspecialidad(e.target.value)}
      />

      <div className="preview-card">
        <h4>Vista Previa</h4>
        <p><strong>Nombre:</strong> {nombre || '...'}</p>
        <p><strong>Especialidad:</strong> {especialidad || '...'}</p>
      </div>
    </div>
  )
}

export default RegistrationForm
