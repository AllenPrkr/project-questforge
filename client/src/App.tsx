import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { CampaignsPage } from './pages/CampaignsPage'
import { AboutPage } from './pages/AboutPage'
import { CompendiumPage } from './pages/CompendiumPage'
import { HomePage } from './pages/HomePage'
import { NotesPage } from './pages/NotesPage'
import { NotFoundPage } from './pages/NotFoundPage'
import type { Campaign, Monster } from './types'
import './App.css'

const initialCampaigns: Campaign[] = [
  { id: 'sample-1', name: 'La cripta de los ecos', description: 'Una expedición bajo las ruinas de Valdoria.', system: 'D&D 5e', updatedAt: 'Última sesión hace 2 días', color: 'violet' },
  { id: 'sample-2', name: 'Fronteras de Eldoria', description: 'Intriga, dragones y un reino al borde de la guerra.', system: 'D&D 5e', updatedAt: 'Última sesión hace 8 días', color: 'gold' },
]
const previewMonsters: Monster[] = [
  { index: 'aboleth', name: 'Aboleth' },
  { index: 'ancient-red-dragon', name: 'Ancient Red Dragon' },
  { index: 'beholder', name: 'Beholder' },
  { index: 'blink-dog', name: 'Blink Dog' },
]

function App() {
  const [campaigns, setCampaigns] = useState(initialCampaigns)
  const createCampaign = () => setCampaigns((current) => [{ id: `sample-${Date.now()}`, name: 'Nueva campaña', description: 'Lista para escribir la próxima aventura.', system: 'D&D 5e', updatedAt: 'Creada ahora', color: 'teal' }, ...current])

  return <BrowserRouter><Routes><Route element={<AppLayout />}><Route path="/" element={<HomePage campaigns={campaigns} monsters={previewMonsters} onCreateCampaign={createCampaign} />} /><Route path="/campaigns" element={<CampaignsPage campaigns={campaigns} onCreateCampaign={createCampaign} />} /><Route path="/compendium" element={<CompendiumPage />} /><Route path="/notes" element={<NotesPage />} /><Route path="/about" element={<AboutPage />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes></BrowserRouter>
}

export default App
