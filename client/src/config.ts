const configuredApiUrl = import.meta.env.VITE_API_URL?.trim()

export const API_URL = configuredApiUrl ? configuredApiUrl.replace(/\/$/, '') : ''

export function getApiUrl(): string {
  if (!API_URL) {
    throw new Error('La API no está configurada. Define la variable VITE_API_URL.')
  }
  return API_URL
}

export const APP_NAME = 'QuestForge'
export const MONSTERS_PER_PAGE = 8
