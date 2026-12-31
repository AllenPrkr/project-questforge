import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthProvider'
import { useAuth } from './context/useAuth'
import { AboutPage } from './pages/AboutPage'
import { AuthPage } from './pages/AuthPage'
import { CampaignsPage } from './pages/CampaignsPage'
import { CompendiumPage } from './pages/CompendiumPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { NotesPage } from './pages/NotesPage'
import { createCampaign, deleteCampaign, getCampaigns } from './utils/api'
import type { Campaign, CampaignColor, Monster } from './types'
import './App.css'

const previewMonsters: Monster[] = [
  { index: 'aboleth', name: 'Aboleth' },
  { index: 'ancient-red-dragon', name: 'Ancient Red Dragon' },
  { index: 'beholder', name: 'Beholder' },
  { index: 'blink-dog', name: 'Blink Dog' },
]

function mapCampaign(campaign: Awaited<ReturnType<typeof getCampaigns>>[number], index = 0): Campaign {
  const colors: CampaignColor[] = ['violet', 'gold', 'teal']
  return { id: campaign._id, name: campaign.name, description: campaign.description, system: campaign.system, updatedAt: new Date(campaign.updatedAt).toLocaleDateString('es-MX'), color: colors[index % colors.length] }
}

function AppRoutes() {
  const { currentUser } = useAuth()
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [isCampaignsLoading, setIsCampaignsLoading] = useState(false)
  const [campaignError, setCampaignError] = useState('')

  useEffect(() => {
    if (!currentUser) { setCampaigns([]); return }
    setIsCampaignsLoading(true)
    getCampaigns()
      .then((items) => setCampaigns(items.map(mapCampaign)))
      .catch((error: unknown) => setCampaignError(error instanceof Error ? error.message : 'No se pudieron cargar las campañas.'))
      .finally(() => setIsCampaignsLoading(false))
  }, [currentUser])

  async function handleCreateCampaign() {
    const input = window.prompt('Nombre de la campaña')
    if (input === null) return
    const name = input.trim()
    if (name.length < 2) {
      setCampaignError('El nombre de la campaña debe tener al menos 2 caracteres.')
      return
    }
    if (name.length > 80) {
      setCampaignError('El nombre de la campaña no puede superar los 80 caracteres.')
      return
    }
    try {
      const campaign = await createCampaign({ name, description: 'Una nueva aventura de QuestForge.', system: 'D&D 5e' })
      setCampaigns((current) => [mapCampaign(campaign, current.length), ...current])
      setCampaignError('')
    } catch (error) {
      setCampaignError(error instanceof Error ? error.message : 'No se pudo crear la campaña.')
    }
  }

  async function handleDeleteCampaign(id: string) {
    try {
      await deleteCampaign(id)
      setCampaigns((current) => current.filter((campaign) => campaign.id !== id))
      setCampaignError('')
    } catch (error) {
      setCampaignError(error instanceof Error ? error.message : 'No se pudo eliminar la campaña.')
    }
  }

  return <Routes>
    <Route path="/signin" element={currentUser ? <Navigate to="/campaigns" replace /> : <AuthPage mode="signin" />} />
    <Route path="/signup" element={currentUser ? <Navigate to="/campaigns" replace /> : <AuthPage mode="signup" />} />
    <Route element={<AppLayout />}>
      <Route path="/" element={<HomePage campaigns={campaigns} monsters={previewMonsters} onCreateCampaign={handleCreateCampaign} error={campaignError} />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/campaigns" element={<CampaignsPage campaigns={campaigns} isLoading={isCampaignsLoading} onCreateCampaign={handleCreateCampaign} onDeleteCampaign={handleDeleteCampaign} error={campaignError} />} />
        <Route path="/notes" element={<NotesPage />} />
      </Route>
      <Route path="/compendium" element={<CompendiumPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
}

function App() { return <BrowserRouter><AuthProvider><AppRoutes /></AuthProvider></BrowserRouter> }
export default App
