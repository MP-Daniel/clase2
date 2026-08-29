function UserProfileCard({ nombre, rol, avatarUrl, activo, onToggleActivo }) {
  return (
    <div className="profile-card">
      <img src={avatarUrl} alt={nombre} className="avatar" />
      <h3>{nombre}</h3>
      <p className="role">{rol}</p>
      <span className={`status-badge ${activo ? 'online' : 'offline'}`}>
        {activo ? 'En Línea' : 'Desconectado'}
      </span>
      <button className="toggle-status" onClick={onToggleActivo}>
        {activo ? 'Desactivar' : 'Activar'}
      </button>
    </div>
  )
}

export default UserProfileCard
