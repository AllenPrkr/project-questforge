import { useEffect, useState } from 'react'
import { Loader } from '../components/Loader'
import { MonsterCard } from '../components/MonsterCard'
import { getMonsters } from '../utils/dndApi'
import type { Monster } from '../types'

export function CompendiumPage() {
  const [search, setSearch] = useState('')
  const [monsters, setMonsters] = useState<Monster[]>([])
  const [totalResults, setTotalResults] = useState(0)
  const [offset, setOffset] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setIsLoading(true); setError('')
      try {
        const data = await getMonsters(search, 0, controller.signal)
        setMonsters(data.results); setTotalResults(data.count); setOffset(data.results.length)
      }
      catch (requestError) {
        if (requestError instanceof DOMException && requestError.name === 'AbortError') return
        setMonsters([]); setTotalResults(0); setError('Algo salió mal con la solicitud. Puede ser un problema de conexión o del servidor. Inténtalo de nuevo más tarde.')
      }
      finally { setIsLoading(false) }
    }, 250)
    return () => { window.clearTimeout(timer); controller.abort() }
  }, [search])

  async function loadMore() {
    setIsLoadingMore(true); setError('')
    try {
      const data = await getMonsters(search, offset)
      setMonsters((current) => [...current, ...data.results]); setOffset((current) => current + data.results.length)
    } catch {
      setError('Algo salió mal con la solicitud. Puede ser un problema de conexión o del servidor. Inténtalo de nuevo más tarde.')
    } finally { setIsLoadingMore(false) }
  }

  const canLoadMore = monsters.length < totalResults

  return <section className="content-wrap"><div className="welcome-row compact"><div><p className="eyebrow">D&D 5E SRD</p><h1>El compendio<br /><em>de tu mundo.</em></h1><p className="intro">Busca criaturas y encuentra la chispa para tu próxima sesión.</p></div></div><label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar monstruos..." aria-label="Buscar monstruos" /><span className="search-hint">{monsters.length} de {totalResults || '...'} resultados</span></label>{error && <p className="error-message" role="alert">{error}</p>}{isLoading ? <div className="loading"><Loader /> Consultando el compendio...</div> : monsters.length ? <><div className="monster-grid">{monsters.map((monster) => <MonsterCard key={monster.index} monster={monster} />)}</div>{canLoadMore && <button className="load-more-button" type="button" onClick={loadMore} disabled={isLoadingMore}>{isLoadingMore ? 'Cargando...' : 'Mostrar más'}</button>}</> : <div className="empty-state"><div className="empty-icon">✧</div><h2>Sin resultados</h2><p>Prueba con otro nombre de criatura.</p></div>}</section>
}
