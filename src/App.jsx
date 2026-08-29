import { useState } from 'react'
import UserProfileCard from './components/UserProfileCard'
import VoteSystem from './components/VoteSystem'
import RegistrationForm from './components/RegistrationForm'
import FAQItem from './components/FAQItem'
import './App.css'

const usuariosIniciales = [
  {
    nombre: 'Ana Torres',
    rol: 'Frontend Developer',
    avatarUrl: 'https://i.pravatar.cc/150?img=47',
    activo: true,
  },
  {
    nombre: 'Carlos Ruiz',
    rol: 'Backend Developer',
    avatarUrl: 'https://i.pravatar.cc/150?img=12',
    activo: false,
  },
]

const preguntas = [
  {
    pregunta: '¿Qué es useState?',
    respuesta: 'Un hook de React para declarar y actualizar estado local dentro de un componente funcional..........',
  },
  {
    pregunta: '¿Qué son las props?',
    respuesta: 'Son datos que un componente padre pasa a un componente hijo para configurarlo o darle contenido.',
  },
  {
    pregunta: '¿Qué es el renderizado condicional?',
    respuesta: 'Es mostrar u ocultar elementos según una condición, usando operadores ternarios o el operador &&.',
  },
  {
    pregunta: '¿Qué es un hook en React?',
    respuesta: 'Un hook es una función especial que permite usar estado y otras características de React en componentes funcionales.',
  }
]

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [usuarios, setUsuarios] = useState(usuariosIniciales)

  const handleToggleActivo = (nombre) => {
    setUsuarios(
      usuarios.map((usuario) =>
        usuario.nombre === nombre ? { ...usuario, activo: !usuario.activo } : usuario
      )
    )
  }

  return (
    <div className={`container ${isDarkMode ? 'dark' : 'light'}`}>
      <header className="dashboard-header">
        <h1>Dashboard React</h1>
        <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)}>
          {isDarkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
        </button>
      </header>

      <section className="dashboard-section">
        <h2>Perfiles</h2>
        <div className="cards-row">
          {usuarios.map((usuario) => (
            <UserProfileCard
              key={usuario.nombre}
              {...usuario}
              onToggleActivo={() => handleToggleActivo(usuario.nombre)}
            />
          ))}
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Votación</h2>
        <VoteSystem />
      </section>

      <section className="dashboard-section">
        <h2>Registro de Estudiante</h2>
        <RegistrationForm />
      </section>

      <section className="dashboard-section">
        <h2>Preguntas Frecuentes</h2>
        {preguntas.map((item) => (
          <FAQItem key={item.pregunta} pregunta={item.pregunta} respuesta={item.respuesta} />
        ))}
      </section>
    </div>
  )
}

export default App
