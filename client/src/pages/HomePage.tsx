import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CampaignCard } from '../components/CampaignCard'
import { MonsterCard } from '../components/MonsterCard'
import type { Campaign, Monster } from '../types'

interface HomePageProps {
  campaigns: Campaign[]
  monsters: Monster[]
  onCreateCampaign: () => void
  error: string
}

export function HomePage({ campaigns, monsters, onCreateCampaign, error }: HomePageProps) {
  const [showAll, setShowAll] = useState(false)
  const visibleCampaigns = showAll ? campaigns : campaigns.slice(0, 2)

  return <section className="content-wrap">
    <div className="welcome-row"><div><p className="eyebrow">SÁBADO, 20 DE DICIEMBRE</p><h1>Tu próxima aventura<br /><em>comienza aquí.</em></h1><p className="intro">Organiza tus mundos, prepara tus encuentros y mantén viva cada historia.</p></div><button className="primary-button" type="button" onClick={onCreateCampaign}>＋ Nueva campaña</button></div>
    {error && <p className="error-message" role="alert">{error}</p>}
    <div className="stats-grid"><div className="stat-card"><span className="stat-icon violet-bg">◈</span><div><strong>{campaigns.length}</strong><span>Campañas activas</span></div><b className="trend">+1 este mes</b></div><div className="stat-card"><span className="stat-icon gold-bg">♟</span><div><strong>12</strong><span>Personajes</span></div><b className="trend">+3 esta semana</b></div><div className="stat-card"><span className="stat-icon teal-bg">✧</span><div><strong>48</strong><span>Favoritos del compendio</span></div><b className="trend neutral">Tu colección</b></div></div>
    <div className="section-heading"><div><p className="eyebrow">TU MESA</p><h2>Campañas recientes</h2></div><button className="text-button" type="button" onClick={() => setShowAll(!showAll)}>{showAll ? 'Ver menos' : 'Ver todas'} <span>→</span></button></div>
    <div className="campaign-grid">{visibleCampaigns.map((campaign) => <CampaignCard key={campaign.id} campaign={campaign} />)}<button className="new-campaign-card" type="button" onClick={onCreateCampaign}><span>＋</span><strong>Crear una campaña</strong><small>Comienza una nueva aventura</small></button></div>
    <section className="compendium-preview"><div className="section-heading"><div><p className="eyebrow">INSPIRACIÓN</p><h2>Explora el compendio</h2></div><Link className="text-button" to="/compendium">Abrir compendio <span>→</span></Link></div><div className="monster-strip">{monsters.slice(0, 4).map((monster) => <MonsterCard key={monster.index} monster={monster} />)}</div></section>
  </section>
}
