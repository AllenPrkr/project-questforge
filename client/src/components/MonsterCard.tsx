import type { Monster } from '../types'

interface MonsterCardProps {
  monster: Monster
}

export function MonsterCard({ monster }: MonsterCardProps) {
  return (
    <article className="monster-card">
      <div className="monster-card__art" aria-hidden="true">♞</div>
      <div><span className="monster-card__type">CREATURE</span><h3>{monster.name}</h3><p>Ver detalles del recurso</p></div>
      <button type="button" aria-label={`Abrir ${monster.name}`}>→</button>
    </article>
  )
}
