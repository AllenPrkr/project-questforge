import { useEffect, useMemo, useState } from 'react'
import './App.css'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const sampleCampaigns = [
  {
    id: 'sample-1',
    name: 'La cripta de los ecos',
    description: 'Una expedición bajo las ruinas de Valdoria.',
    system: 'D&D 5e',
    updatedAt: 'Última sesión hace 2 días',
    color: 'violet',
  },
  {
    id: 'sample-2',
    name: 'Fronteras de Eldoria',
    description: 'Intriga, dragones y un reino al borde de la guerra.',
    system: 'D&D 5e',
    updatedAt: 'Última sesión hace 8 días',
    color: 'gold',
  },
]

function App() {
  const [activeSection, setActiveSection] = useState('overview')
  const [campaigns, setCampaigns] = useState(sampleCampaigns)
  const [monsters, setMonsters] = useState([])
  const [monsterSearch, setMonsterSearch] = useState('')
  const [isLoadingMonsters, setIsLoadingMonsters] = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    async function loadMonsters() {
      setIsLoadingMonsters(true)
      setApiError('')

      try {
        const query = monsterSearch ? `&search=${encodeURIComponent(monsterSearch)}` : ''
        const response = await fetch(`${apiUrl}/dnd/monsters?limit=8${query}`)
        if (!response.ok) throw new Error('No pudimos cargar el compendio.')
        const data = await response.json()
        setMonsters(data.results || [])
      } catch (error) {
        setApiError('No pudimos conectar con el compendio. Comprueba que el backend esté activo.')
      } finally {
        setIsLoadingMonsters(false)
      }
    }

    const timer = setTimeout(loadMonsters, 250)
    return () => clearTimeout(timer)
  }, [monsterSearch])

  const totalMonstersLabel = useMemo(() => {
    if (!monsters.length) return 'Sin resultados'
    return `${monsters.length} resultados`
  }, [monsters])

  function createDemoCampaign() {
    const nextCampaign = {
      id: `sample-${Date.now()}`,
      name: 'Nueva campaña',
      description: 'Lista para escribir la próxima aventura.',
      system: 'D&D 5e',
      updatedAt: 'Creada ahora',
      color: 'teal',
    }
    setCampaigns((current) => [nextCampaign, ...current])
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">✦</div>
          <div>
            <strong>QuestForge</strong>
            <span>Campaign companion</span>
          </div>
        </div>

        <nav className="main-nav" aria-label="Navegación principal">
          <button className={activeSection === 'overview' ? 'nav-item active' : 'nav-item'} onClick={() => setActiveSection('overview')}>
            <span>⌂</span> Resumen
          </button>
          <button className={activeSection === 'campaigns' ? 'nav-item active' : 'nav-item'} onClick={() => setActiveSection('campaigns')}>
            <span>◈</span> Mis campañas
          </button>
          <button className={activeSection === 'compendium' ? 'nav-item active' : 'nav-item'} onClick={() => setActiveSection('compendium')}>
            <span>✧</span> Compendio D&D
          </button>
          <button className="nav-item" onClick={() => setActiveSection('notes')}>
            <span>▤</span> Notas de sesión
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="profile-card">
            <div className="avatar">AP</div>
            <div>
              <strong>Adventurer</strong>
              <span>Dungeon master</span>
            </div>
            <span className="more">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> QuestForge</div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Buscar">⌕</button>
            <button className="notification-button" aria-label="Notificaciones">♢<i /></button>
            <button className="user-chip"><span className="avatar small">AP</span> AP <span>⌄</span></button>
          </div>
        </header>

        <section className="content-wrap">
          {activeSection === 'overview' && (
            <>
              <div className="welcome-row">
                <div>
                  <p className="eyebrow">SÁBADO, 20 DE DICIEMBRE</p>
                  <h1>Tu próxima aventura<br /><em>comienza aquí.</em></h1>
                  <p className="intro">Organiza tus mundos, prepara tus encuentros y mantén viva cada historia.</p>
                </div>
                <button className="primary-button" onClick={createDemoCampaign}>＋ Nueva campaña</button>
              </div>

              <div className="stats-grid">
                <div className="stat-card"><span className="stat-icon violet-bg">◈</span><div><strong>{campaigns.length}</strong><span>Campañas activas</span></div><b className="trend">+1 este mes</b></div>
                <div className="stat-card"><span className="stat-icon gold-bg">♟</span><div><strong>12</strong><span>Personajes</span></div><b className="trend">+3 esta semana</b></div>
                <div className="stat-card"><span className="stat-icon teal-bg">✧</span><div><strong>48</strong><span>Favoritos del compendio</span></div><b className="trend neutral">Tu colección</b></div>
              </div>

              <div className="section-heading"><div><p className="eyebrow">TU MESA</p><h2>Campañas recientes</h2></div><button className="text-button" onClick={() => setActiveSection('campaigns')}>Ver todas <span>→</span></button></div>
              <div className="campaign-grid">
                {campaigns.map((campaign) => <CampaignCard key={campaign.id} campaign={campaign} />)}
                <button className="new-campaign-card" onClick={createDemoCampaign}><span>＋</span><strong>Crear una campaña</strong><small>Comienza una nueva aventura</small></button>
              </div>

              <section className="compendium-preview">
                <div className="section-heading"><div><p className="eyebrow">INSPIRACIÓN</p><h2>Explora el compendio</h2></div><button className="text-button" onClick={() => setActiveSection('compendium')}>Abrir compendio <span>→</span></button></div>
                <div className="monster-strip">
                  {monsters.slice(0, 4).map((monster) => <MonsterCard key={monster.index} monster={monster} />)}
                </div>
              </section>
            </>
          )}

          {activeSection === 'campaigns' && <CampaignsView campaigns={campaigns} onCreate={createDemoCampaign} />}

          {activeSection === 'compendium' && (
            <section>
              <div className="welcome-row compact"><div><p className="eyebrow">D&D 5E SRD</p><h1>El compendio<br /><em>de tu mundo.</em></h1><p className="intro">Busca criaturas y encuentra la chispa para tu próxima sesión.</p></div></div>
              <div className="search-box"><span>⌕</span><input value={monsterSearch} onChange={(event) => setMonsterSearch(event.target.value)} placeholder="Buscar monstruos..." aria-label="Buscar monstruos" /><span className="search-hint">{totalMonstersLabel}</span></div>
              {apiError && <p className="error-message">{apiError}</p>}
              {isLoadingMonsters ? <div className="loading">Consultando el compendio...</div> : <div className="monster-grid">{monsters.map((monster) => <MonsterCard key={monster.index} monster={monster} />)}</div>}
            </section>
          )}

          {activeSection === 'notes' && <EmptyState title="Tus notas de sesión" description="Pronto podrás guardar escenas, pistas y momentos memorables de tus campañas." />}
        </section>
      </main>
    </div>
  )
}

function CampaignCard({ campaign }) {
  return <article className={`campaign-card ${campaign.color}`}><div className="card-art"><span>✦</span><span>◒</span></div><div className="campaign-card-body"><div className="card-meta"><span>{campaign.system}</span><button aria-label={`Opciones de ${campaign.name}`}>•••</button></div><h3>{campaign.name}</h3><p>{campaign.description}</p><small>{campaign.updatedAt}</small></div></article>
}

function MonsterCard({ monster }) {
  return <article className="monster-card"><div className="monster-art">♞</div><div><span className="monster-type">CREATURE</span><h3>{monster.name}</h3><p>Ver detalles del recurso</p></div><button aria-label={`Abrir ${monster.name}`}>→</button></article>
}

function CampaignsView({ campaigns, onCreate }) {
  return <section><div className="welcome-row compact"><div><p className="eyebrow">TU MESA</p><h1>Todas tus<br /><em>campañas.</em></h1></div><button className="primary-button" onClick={onCreate}>＋ Nueva campaña</button></div><div className="campaign-grid">{campaigns.map((campaign) => <CampaignCard key={campaign.id} campaign={campaign} />)}<button className="new-campaign-card" onClick={onCreate}><span>＋</span><strong>Crear una campaña</strong><small>Comienza una nueva aventura</small></button></div></section>
}

function EmptyState({ title, description }) {
  return <div className="empty-state"><div className="empty-icon">✧</div><h2>{title}</h2><p>{description}</p></div>
}

export default App
