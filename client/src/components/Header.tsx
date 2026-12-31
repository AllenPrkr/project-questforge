import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export function Header() {
  const { currentUser, signOut } = useAuth()

  return (
    <header className="topbar">
      <Link className="breadcrumb" to="/">Workspace <span>/</span> QuestForge</Link>
      <div className="topbar-actions">
        <Link className="icon-button" to="/compendium" aria-label="Buscar monstruos" title="Buscar monstruos">⌕</Link>
        {currentUser
          ? <><Link className="user-name" to="/campaigns">{currentUser.name}</Link><button className="text-button" type="button" onClick={signOut}>Cerrar sesión</button></>
          : <Link className="text-button" to="/signin">Iniciar sesión</Link>}
      </div>
    </header>
  )
}
