import { API_URL, MONSTERS_PER_PAGE } from '../config'
import type { MonsterListResponse } from '../types'

export async function getMonsters(search = ''): Promise<MonsterListResponse> {
  const params = new URLSearchParams({ limit: String(MONSTERS_PER_PAGE) })
  if (search.trim()) params.set('search', search.trim())

  const response = await fetch(`${API_URL}/dnd/monsters?${params.toString()}`)
  if (!response.ok) throw new Error('No pudimos cargar el compendio.')
  return response.json() as Promise<MonsterListResponse>
}
