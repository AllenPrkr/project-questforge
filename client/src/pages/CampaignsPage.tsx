import { CampaignCard } from '../components/CampaignCard'
import type { Campaign } from '../types'

interface CampaignsPageProps { campaigns: Campaign[]; onCreateCampaign: () => void }

export function CampaignsPage({ campaigns, onCreateCampaign }: CampaignsPageProps) {
  return <section className="content-wrap"><div className="welcome-row compact"><div><p className="eyebrow">TU MESA</p><h1>Todas tus<br /><em>campañas.</em></h1></div><button className="primary-button" type="button" onClick={onCreateCampaign}>＋ Nueva campaña</button></div><div className="campaign-grid">{campaigns.map((campaign) => <CampaignCard key={campaign.id} campaign={campaign} />)}<button className="new-campaign-card" type="button" onClick={onCreateCampaign}><span>＋</span><strong>Crear una campaña</strong><small>Comienza una nueva aventura</small></button></div></section>
}
