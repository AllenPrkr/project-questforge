import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Header() {
  const { user, signOut } = useAuth()
  return <header className="topbar"><Link className="breadcrumb" to="/">Workspace <span>/</span> QuestForge</Link><div className="topbar-actions">
    <button className="icon-button" type="button" aria-label="Buscar">⌕</button>
    {user ? <><span className="user-name">{user.name}</span><button className="text-button" type="button" onClick={signOut}>Cerrar sesión</button></> : <Link className="text-button" to="/signin">Iniciar sesión</Link>}
  </div></header>
}

