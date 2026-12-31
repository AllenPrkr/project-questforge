import { NavLink, Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

const navClass = ({ isActive }: { isActive: boolean }) => isActive ? 'nav-item active' : 'nav-item'

export function AppLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">✦</div><div><strong>QuestForge</strong><span>Campaign companion</span></div></div>
        <nav className="main-nav" aria-label="Navegación principal">
          <NavLink className={navClass} to="/" end aria-label="Resumen" title="Resumen"><span>⌂</span> Resumen</NavLink>
          <NavLink className={navClass} to="/campaigns" aria-label="Mis campañas" title="Mis campañas"><span>◈</span> Mis campañas</NavLink>
          <NavLink className={navClass} to="/compendium" aria-label="Compendio D&D" title="Compendio D&D"><span>✧</span> Compendio D&amp;D</NavLink>
          <NavLink className={navClass} to="/notes" aria-label="Notas de sesión" title="Notas de sesión"><span>▤</span> Notas de sesión</NavLink>
        </nav>
        <div className="sidebar-footer"><div className="profile-card"><div className="avatar">AP</div><div><strong>Adventurer</strong><span>Dungeon master</span></div><span className="more">•••</span></div></div>
      </aside>
      <div className="page-column"><Header /><main className="main-content"><Outlet /></main><Footer /></div>
    </div>
  )
}
