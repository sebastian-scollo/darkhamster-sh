import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'

const enlaces = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [abierto, setAbierto] = useState(false)
  const location = useLocation()

  const cerrar = () => setAbierto(false)

  return (
    <header className="bg-violet-950 shadow-lg sticky top-0 z-40 border-b border-amber-400/20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center gap-4">
        {/* Logo + nombre (siempre visible) */}
        <Link to="/" onClick={cerrar} className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Dark Hamster"
            className="h-14 w-14 object-contain transition-transform group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="text-cream font-bold text-lg tracking-wide block">
              Dark Hamster
            </span>
            <p className="text-amber-300 text-[11px] italic">
              Aromaterapia y sahumerios
            </p>
          </div>
        </Link>

        {/* Nav desktop */}
        <nav className="hidden md:flex gap-6 text-cream/90">
          {enlaces.map((e) =>
            e.to ? (
              <Link
                key={e.label}
                to={e.to}
                className="hover:text-amber-300 transition-colors"
              >
                {e.label}
              </Link>
            ) : (
              <a
                key={e.label}
                href={e.href}
                className="hover:text-amber-300 transition-colors"
              >
                {e.label}
              </a>
            )
          )}
        </nav>

        {/* Botón hamburguesa (solo mobile) */}
        <button
          onClick={() => setAbierto(!abierto)}
          className="md:hidden text-cream p-2"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {abierto ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Menú desplegable mobile */}
      {abierto && (
        <nav className="md:hidden bg-violet-900 border-t border-amber-400/20 px-4 py-3 flex flex-col gap-1">
          {enlaces.map((e) =>
            e.to ? (
              <Link
                key={e.label}
                to={e.to}
                onClick={cerrar}
                className={`py-2 px-3 rounded-lg transition-colors ${
                  location.pathname === e.to
                    ? 'bg-violet-800 text-amber-300'
                    : 'text-cream hover:bg-violet-800'
                }`}
              >
                {e.label}
              </Link>
            ) : (
              <a
                key={e.label}
                href={e.href}
                onClick={cerrar}
                className="py-2 px-3 rounded-lg text-cream hover:bg-violet-800 transition-colors"
              >
                {e.label}
              </a>
            )
          )}
        </nav>
      )}
    </header>
  )
}