export type CampaignColor = 'violet' | 'gold' | 'teal'

export interface Campaign {
  id: string
  name: string
  description: string
  system: string
  updatedAt: string
  color: CampaignColor
}

export interface Monster {
  index: string
  name: string
  url?: string
}

export interface MonsterListResponse {
  count: number
  results: Monster[]
}
