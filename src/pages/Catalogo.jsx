import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'

export default function Catalogo() {
  const { productos, cargando, error } = useProducts()
  const [filtro, setFiltro] = useState('Todos')

  if (cargando) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-24 text-center">
        <div className="inline-block w-12 h-12 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
        <p className="mt-4 text-violet-700">Cargando productos...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-24 text-center">
        <p className="text-red-600 mb-2">Error al cargar productos:</p>
        <p className="text-sm text-gray-500">{error}</p>
      </div>
    )
  }

  const categorias = ['Todos', ...new Set(productos.map((p) => p.categoria))]
  const productosFiltrados =
    filtro === 'Todos' ? productos : productos.filter((p) => p.categoria === filtro)

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-violet-950 mb-2">Nuestro Catálogo</h1>
        <p className="text-violet-600">Elegí el aroma perfecto para cada momento</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => setFiltro(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              filtro === cat
                ? 'bg-violet-700 text-white shadow-md'
                : 'bg-violet-100 text-violet-800 hover:bg-violet-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {productosFiltrados.length === 0 ? (
        <p className="text-center text-violet-600 py-12">
          No hay productos en esta categoría todavía.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productosFiltrados.map((p) => (
            <ProductCard key={p.id ?? p.nombre} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}