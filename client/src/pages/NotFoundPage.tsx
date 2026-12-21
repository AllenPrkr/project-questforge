import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <section className="content-wrap"><div className="empty-state"><div className="empty-icon">?</div><h2>Página no encontrada</h2><p>La ruta que buscas no existe.</p><Link className="primary-button" to="/">Volver al resumen</Link></div></section>
}
