import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import logo from '../assets/logo.png'

export default function Home() {
  const { productos, cargando } = useProducts()
  const destacados = productos.slice(0, 3)

  return (
    <div>
      <section className="relative bg-gradient-to-b from-violet-950 via-violet-900 to-violet-800 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-8 left-8 w-72 h-72 bg-amber-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-10 w-80 h-80 bg-violet-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <img
            src={logo}
            alt="Dark Hamster - Aromaterapia y sahumerios"
            className="mx-auto w-56 md:w-72 mb-8 drop-shadow-2xl"
          />
          <p className="text-amber-300 text-sm uppercase tracking-[0.3em] mb-3">
            ✨ Aromas con intención ✨
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-cream mb-4">Dark Hamster</h1>
          <p className="text-lg text-violet-200 mb-10 max-w-2xl mx-auto">
            Sahumerios artesanales para transformar tu espacio y tu energía.
          </p>
          <Link
            to="/catalogo"
            className="inline-block bg-amber-400 hover:bg-amber-300 text-violet-950 px-8 py-3 rounded-full font-semibold transition-colors shadow-lg"
          >
            Descubrí el catálogo
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-violet-950 mb-2">Más vendidos</h2>
          <p className="text-violet-600">Los aromas favoritos de nuestra comunidad</p>
        </div>

        {cargando ? (
          <p className="text-center text-violet-600">Cargando...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destacados.map((p) => (
              <ProductCard key={p.id ?? p.nombre} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}