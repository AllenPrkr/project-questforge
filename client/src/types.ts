export type CampaignColor = 'violet' | 'gold' | 'teal'

export interface Campaign {
  id: string
  name: string
  description: string
  system: string
  updatedAt: string
  color: CampaignColor
}

export interface User {
  id: string
  name: string
  email: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface ApiCampaign {
  _id: string
  name: string
  description: string
  system: string
  createdAt: string
  updatedAt: string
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
