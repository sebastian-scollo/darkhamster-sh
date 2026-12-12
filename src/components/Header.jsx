import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useCart } from '../context/CartContext'

const enlaces = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [abierto, setAbierto] = useState(false)
  const location = useLocation()
  const { totalItems } = useCart()

  const cerrar = () => setAbierto(false)

  return (
    <header className="bg-violet-950 shadow-lg sticky top-0 z-40 border-b border-amber-400/20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center gap-4">
        <Link to="/" onClick={cerrar} className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Dark Hamster"
            className="h-14 w-14 object-contain transition-transform group-hover:scale-105"
          />
          <div className="leading-tight hidden sm:block">
            <span className="text-cream font-bold text-lg tracking-wide block">
              Dark Hamster
            </span>
            <p className="text-amber-300 text-[11px] italic">
              Aromaterapia y sahumerios
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex gap-6 text-cream/90 items-center">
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
          
          {/* Ícono de Carrito */}
          <Link to="/carrito" className="relative text-cream hover:text-amber-300 transition-colors ml-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-400 text-violet-950 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>

        <div className="md:hidden flex items-center gap-4">
          {/* Ícono de Carrito Mobile */}
          <Link to="/carrito" className="relative text-cream">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-400 text-violet-950 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setAbierto(!abierto)}
            className="text-cream p-2"
            aria-label="Menú"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {abierto ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {abierto && (
        <nav className="md:hidden bg-violet-900 border-t border-amber-400/20 px-4 py-3 flex flex-col gap-1">
          {enlaces.map((e) =>
            e.to ? (
              <Link
                key={e.label}
                to={e.to}
                onClick={cerrar}
                className={`py-2 px-3 rounded-lg transition-colors ${
                  location.pathname === e.to ? 'bg-violet-800 text-amber-300' : 'text-cream hover:bg-violet-800'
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