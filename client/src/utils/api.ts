import { getApiUrl } from '../config'
import type { ApiCampaign, AuthResponse, User } from '../types'

const TOKEN_KEY = 'questforge-token'

interface ApiErrorBody { message?: string }

export function getToken(): string | null { return localStorage.getItem(TOKEN_KEY) }
export function saveToken(token: string): void { localStorage.setItem(TOKEN_KEY, token) }
export function clearToken(): void { localStorage.removeItem(TOKEN_KEY) }

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers)
  headers.set('Content-Type', 'application/json')
  const token = getToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)
  const response = await fetch(`${getApiUrl()}${path}`, { ...options, headers })
  const body = await response.json().catch(() => ({})) as ApiErrorBody
  if (!response.ok) throw new Error(body.message || 'No se pudo completar la solicitud.')
  return body as T
}

export async function signIn(email: string, password: string): Promise<AuthResponse> {
  const result = await request<AuthResponse>('/auth/signin', { method: 'POST', body: JSON.stringify({ email, password }) })
  saveToken(result.token)
  return result
}

export async function signUp(name: string, email: string, password: string): Promise<AuthResponse> {
  const result = await request<AuthResponse>('/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password }) })
  saveToken(result.token)
  return result
}

export const getCurrentUser = (): Promise<User> => request<User>('/users/me')
export const getCampaigns = (): Promise<ApiCampaign[]> => request<ApiCampaign[]>('/campaigns')
export const createCampaign = (data: { name: string; description: string; system: string }): Promise<ApiCampaign> => request<ApiCampaign>('/campaigns', { method: 'POST', body: JSON.stringify(data) })
export const deleteCampaign = (id: string): Promise<void> => request<void>(`/campaigns/${id}`, { method: 'DELETE' })
