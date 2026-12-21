import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Header() {
  const { currentUser, signOut } = useAuth()
  return <header className="topbar"><Link className="breadcrumb" to="/">Workspace <span>/</span> QuestForge</Link><div className="topbar-actions">
    <button className="icon-button" type="button" aria-label="Buscar">⌕</button>
    {currentUser ? <><Link className="user-name" to="/campaigns">{currentUser.name}</Link><button className="text-button" type="button" onClick={signOut}>Cerrar sesión</button></> : <Link className="text-button" to="/signin">Iniciar sesión</Link>}
  </div></header>
}
