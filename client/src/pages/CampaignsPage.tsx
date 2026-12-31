import { useState, type FormEvent } from 'react'
import { CampaignCard } from '../components/CampaignCard'
import { Loader } from '../components/Loader'
import type { Campaign } from '../types'

interface CampaignsPageProps { campaigns: Campaign[]; isLoading: boolean; onCreateCampaign: () => Promise<void>; onDeleteCampaign: (id: string) => Promise<void>; error: string }

export function CampaignsPage({ campaigns, isLoading, onCreateCampaign, onDeleteCampaign, error }: CampaignsPageProps) {
  const [isDeleting, setIsDeleting] = useState('')

  async function removeCampaign(id: string, name: string) {
    const confirmed = window.confirm(`¿Seguro que quieres eliminar la campaña «${name}»? Esta acción no se puede deshacer.`)
    if (!confirmed) return
    setIsDeleting(id)
    await onDeleteCampaign(id)
    setIsDeleting('')
  }

  function submitCreate(event: FormEvent<HTMLFormElement>) { event.preventDefault(); void onCreateCampaign() }

  return <section className="content-wrap"><div className="welcome-row compact"><div><p className="eyebrow">TU MESA</p><h1>Todas tus<br /><em>campañas.</em></h1></div><form onSubmit={submitCreate}><button className="primary-button" type="submit">＋ Nueva campaña</button></form></div>
    {error && <p className="error-message" role="alert">{error}</p>}
    {isLoading ? <Loader /> : <div className="campaign-grid">{campaigns.map((campaign) => <div key={campaign.id}><CampaignCard campaign={campaign} /><button className="text-button" type="button" onClick={() => void removeCampaign(campaign.id, campaign.name)} disabled={isDeleting === campaign.id}>{isDeleting === campaign.id ? 'Eliminando…' : 'Eliminar'}</button></div>)}<form className="new-campaign-card" onSubmit={submitCreate}><button type="submit"><span>＋</span><strong>Crear una campaña</strong><small>Comienza una nueva aventura</small></button></form></div>}
  </section>
}
