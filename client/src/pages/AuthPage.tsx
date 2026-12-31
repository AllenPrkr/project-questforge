import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

interface AuthPageProps { mode: 'signin' | 'signup' }

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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

  function validateForm(): string {
    if (isSignUp && name.trim().length < 2) return 'Escribe tu nombre (mínimo 2 caracteres).'
    if (!emailPattern.test(email.trim())) return 'Escribe un correo electrónico válido, por ejemplo: nombre@correo.com.'
    if (password.length < 8) return 'La contraseña debe tener al menos 8 caracteres.'
    return ''
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }
    setError('')
    setIsSubmitting(true)
    try {
      await authenticate(mode, { name: name.trim(), email: email.trim(), password })
      navigate((location.state as { from?: string } | null)?.from || '/campaigns', { replace: true })
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudo completar la solicitud.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return <section className="auth-page"><div className="auth-card"><p className="eyebrow">QUESTFORGE</p><h1>{isSignUp ? 'Crea tu cuenta.' : 'Bienvenido de nuevo.'}</h1><p className="intro">{isSignUp ? 'Guarda tus aventuras y construye tus propios mundos.' : 'Inicia sesión para continuar tu aventura.'}</p><form onSubmit={handleSubmit} className="auth-form" noValidate>
    {isSignUp && <label>Nombre<input value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={30} required aria-invalid={Boolean(error && name.trim().length < 2)} /></label>}
    <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required aria-invalid={Boolean(error && !emailPattern.test(email.trim()))} /></label>
    <label>Contraseña<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} required aria-invalid={Boolean(error && password.length < 8)} /></label>
    {error && <p className="error-message" role="alert">{error}</p>}
    <button className="primary-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Cargando…' : isSignUp ? 'Crear cuenta' : 'Iniciar sesión'}</button>
  </form><p className="auth-switch">{isSignUp ? '¿Ya tienes cuenta?' : '¿Todavía no tienes cuenta?'} <Link to={isSignUp ? '/signin' : '/signup'}>{isSignUp ? 'Inicia sesión' : 'Regístrate'}</Link></p></div></section>
}
