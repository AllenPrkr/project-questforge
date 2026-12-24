import type { Campaign } from '../types'

interface CampaignCardProps {
  campaign: Campaign
}

export function CampaignCard({ campaign }: CampaignCardProps) {
  return (
    <article className={`campaign-card ${campaign.color}`}>
      <div className="campaign-card__art" aria-hidden="true"><span>✦</span><span>◒</span></div>
      <div className="campaign-card__body">
        <div className="campaign-card__meta"><span>{campaign.system}</span><button className="campaign-card__menu" type="button" aria-label={`Opciones de ${campaign.name}`}>•••</button></div>
        <h3 className="campaign-card__title">{campaign.name}</h3>
        <p className="campaign-card__description">{campaign.description}</p>
        <small className="campaign-card__date">{campaign.updatedAt}</small>
      </div>
    </article>
  )
}
