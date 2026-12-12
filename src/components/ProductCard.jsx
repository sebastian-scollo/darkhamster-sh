import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { nombre, precio, descripcion, categoria, imagen, disponible, id } = product
  const { addToCart, removeFromCart, updateQuantity, items } = useCart()
  
  // Estado para el efecto visual de "Agregado"
  const [feedback, setFeedback] = useState(false)

  // Buscar si este producto ya está en el carrito
  const itemEnCarrito = items.find((i) => i.id === id)
  const cantidad = itemEnCarrito ? itemEnCarrito.cantidad : 0

  const handleAgregar = () => {
    if (!disponible) return
    
    addToCart(product)
    
    // Activar efecto visual
    setFeedback(true)
    setTimeout(() => setFeedback(false), 1000) // Vuelve a la normalidad en 1 segundo
  }

  const handleQuitarTodo = () => {
    removeFromCart(id)
  }

  return (
    <div className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-violet-100 flex flex-col">
      {/* Imagen y badges */}
      <div className="relative">
        <img
          src={imagen}
          alt={nombre}
          className="w-full h-56 object-cover"
          onError={(e) => {
            e.currentTarget.src = 'https://placehold.co/400x400/241631/EFE4C8?text=Dark+Hamster'
          }}
        />
        <span className="absolute top-3 left-3 text-xs bg-violet-600 text-white px-3 py-1 rounded-full font-medium shadow">
          {categoria}
        </span>

        {!disponible && (
          <div className="absolute inset-0 bg-violet-950/70 flex items-center justify-center">
            <span className="bg-amber-400 text-violet-950 px-6 py-2 rounded-full font-bold text-lg tracking-wide shadow-lg rotate-[-6deg]">
              AGOTADO
            </span>
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-violet-950">{nombre}</h3>
        <p className="text-sm text-gray-600 mt-2 line-clamp-2 flex-grow">{descripcion}</p>
        
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-violet-100">
          <span className="text-xl font-bold text-violet-700">${precio}</span>
          
          {/* ZONA DE ACCIONES */}
          {disponible ? (
            cantidad === 0 ? (
              // CASO 1: No está en el carrito -> Botón Agregar con efecto
              <button
                onClick={handleAgregar}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform active:scale-95 ${
                  feedback
                    ? 'bg-green-500 text-white scale-105 shadow-lg'
                    : 'bg-violet-600 hover:bg-violet-700 text-white'
                }`}
              >
                {feedback ? (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    ¡Agregado!
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    Agregar
                  </>
                )}
              </button>
            ) : (
              // CASO 2: Ya está en el carrito -> Controles de cantidad
              <div className="flex items-center gap-2">
                {/* Botón Quitar todo (Tacho) */}
                <button
                  onClick={handleQuitarTodo}
                  className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                  title="Quitar del carrito"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>

                {/* Contador - 1 + */}
                <div className="flex items-center bg-violet-100 rounded-lg overflow-hidden border border-violet-200">
                  <button
                    onClick={() => updateQuantity(id, cantidad - 1)}
                    className="w-8 h-8 flex items-center justify-center text-violet-700 hover:bg-violet-200 transition-colors font-bold"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-violet-950 bg-white">
                    {cantidad}
                  </span>
                  <button
                    onClick={() => updateQuantity(id, cantidad + 1)}
                    className="w-8 h-8 flex items-center justify-center text-violet-700 hover:bg-violet-200 transition-colors font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            )
          ) : (
            // CASO 3: Agotado
            <span className="bg-gray-200 text-gray-500 px-4 py-2 rounded-lg text-sm font-medium cursor-not-allowed">
              No disponible
            </span>
          )}
        </div>
      </div>
    </div>
  )
}