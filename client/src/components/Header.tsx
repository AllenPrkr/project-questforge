import { Link } from 'react-router-dom'

export function Header() {
  return (
    <header className="topbar">
      <Link className="breadcrumb" to="/">Workspace <span>/</span> QuestForge</Link>
      <div className="topbar-actions">
        <button className="icon-button" type="button" aria-label="Buscar">⌕</button>
        <button className="notification-button" type="button" aria-label="Notificaciones">♢<i /></button>
        <Link className="user-chip" to="/about"><span className="avatar small">AP</span> AP <span>⌄</span></Link>
      </div>
    </header>
  )
}
