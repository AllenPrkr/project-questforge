import { getApiUrl, MONSTERS_PER_PAGE } from '../config'
import type { MonsterListResponse } from '../types'

export async function getMonsters(search = '', offset = 0, signal?: AbortSignal): Promise<MonsterListResponse> {
  const params = new URLSearchParams({ limit: String(MONSTERS_PER_PAGE) })
  params.set('offset', String(offset))
  if (search.trim()) params.set('search', search.trim())

  const response = await fetch(`${getApiUrl()}/dnd/monsters?${params.toString()}`, { signal })
  if (!response.ok) throw new Error('No pudimos cargar el compendio.')
  return response.json() as Promise<MonsterListResponse>
}
