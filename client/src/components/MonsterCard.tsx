import type { Monster } from '../types'

interface MonsterCardProps {
  monster: Monster
}

export function MonsterCard({ monster }: MonsterCardProps) {
  const detailsUrl = monster.url?.startsWith('http')
    ? monster.url
    : `https://www.dnd5eapi.co${monster.url || `/api/2024/monsters/${monster.index}`}`

  return (
    <article className="monster-card">
      <div className="monster-card__art" aria-hidden="true">♞</div>
      <div className="monster-card__content"><span className="monster-card__type">CREATURE</span><h3 className="monster-card__title">{monster.name}</h3><p className="monster-card__description">Ver detalles del recurso</p></div>
      <a className="monster-card__link" href={detailsUrl} target="_blank" rel="noreferrer" aria-label={`Abrir detalles de ${monster.name}`}>→</a>
    </article>
  )
}
