import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface AuthPageProps { mode: 'signin' | 'signup' }

export function AuthPage({ mode }: AuthPageProps) {
  const isSignUp = mode === 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { authenticate } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setIsSubmitting(true)
    try {
      await authenticate(mode, { name, email, password })
      navigate((location.state as { from?: string } | null)?.from || '/campaigns', { replace: true })
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudo completar la solicitud.')
    } finally { setIsSubmitting(false) }
  }

  return <section className="auth-page"><div className="auth-card"><p className="eyebrow">QUESTFORGE</p><h1>{isSignUp ? 'Crea tu cuenta.' : 'Bienvenido de nuevo.'}</h1><p className="intro">{isSignUp ? 'Guarda tus aventuras y construye tus propios mundos.' : 'Inicia sesión para continuar tu aventura.'}</p><form onSubmit={handleSubmit} className="auth-form">
    {isSignUp && <label>Nombre<input value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={30} required /></label>}
    <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
    <label>Contraseña<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} required /></label>
    {error && <p className="error-message" role="alert">{error}</p>}
    <button className="primary-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Cargando…' : isSignUp ? 'Crear cuenta' : 'Iniciar sesión'}</button>
  </form><p className="auth-switch">{isSignUp ? '¿Ya tienes cuenta?' : '¿Todavía no tienes cuenta?'} <Link to={isSignUp ? '/signin' : '/signup'}>{isSignUp ? 'Inicia sesión' : 'Regístrate'}</Link></p></div></section>
}

