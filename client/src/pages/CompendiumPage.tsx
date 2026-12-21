import { useEffect, useState } from 'react'
import { Loader } from '../components/Loader'
import { MonsterCard } from '../components/MonsterCard'
import { getMonsters } from '../utils/dndApi'
import type { Monster } from '../types'

export function CompendiumPage() {
  const [search, setSearch] = useState('')
  const [monsters, setMonsters] = useState<Monster[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(async () => {
      setIsLoading(true); setError('')
      try { const data = await getMonsters(search); setMonsters(data.results) }
      catch { setMonsters([]); setError('No pudimos conectar con el compendio. Comprueba que el backend esté activo.') }
      finally { setIsLoading(false) }
    }, 250)
    return () => window.clearTimeout(timer)
  }, [search])

  return <section className="content-wrap"><div className="welcome-row compact"><div><p className="eyebrow">D&D 5E SRD</p><h1>El compendio<br /><em>de tu mundo.</em></h1><p className="intro">Busca criaturas y encuentra la chispa para tu próxima sesión.</p></div></div><label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar monstruos..." aria-label="Buscar monstruos" /><span className="search-hint">{monsters.length} resultados</span></label>{error && <p className="error-message" role="alert">{error}</p>}{isLoading ? <div className="loading"><Loader /> Consultando el compendio...</div> : monsters.length ? <div className="monster-grid">{monsters.map((monster) => <MonsterCard key={monster.index} monster={monster} />)}</div> : <div className="empty-state"><div className="empty-icon">✧</div><h2>Sin resultados</h2><p>Prueba con otro nombre de criatura.</p></div>}</section>
}
