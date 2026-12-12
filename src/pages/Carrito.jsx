import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { WHATSAPP } from '../config'

export default function Carrito() {
  const { items, updateQuantity, removeFromCart, total, clearCart } = useCart()

  const generarMensajeWhatsApp = () => {
    let mensaje = '¡Hola Dark Hamster! 🐹✨ Quiero hacer el siguiente pedido:\n\n'
    items.forEach((item) => {
      mensaje += `- ${item.cantidad}x ${item.nombre} ($${item.precio * item.cantidad})\n`
    })
    mensaje += `\n*Total: $${total}*\n\n`
    mensaje += 'Mi nombre es: \nMi zona/barrio es: '
    return mensaje
  }

  const handleEnviarPedido = () => {
    const mensaje = generarMensajeWhatsApp()
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`
    window.open(url, '_blank')
  }

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-violet-950 mb-4">Tu carrito está vacío</h1>
        <p className="text-violet-600 mb-8">Agregá algunos sahumerios para transformar tu espacio.</p>
        <Link
          to="/catalogo"
          className="inline-block bg-amber-400 hover:bg-amber-300 text-violet-950 px-6 py-3 rounded-full font-semibold transition-colors"
        >
          Ir al catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-violet-950 mb-8 text-center">Tu Pedido</h1>

      <div className="bg-white rounded-xl shadow-md p-6 border border-violet-100">
        <ul className="divide-y divide-violet-100">
          {items.map((item) => (
            <li key={item.id} className="py-4 flex items-center gap-4">
              <img src={item.imagen} alt={item.nombre} className="w-16 h-16 object-cover rounded-lg" />
              <div className="flex-grow">
                <h3 className="font-semibold text-violet-950">{item.nombre}</h3>
                <p className="text-sm text-violet-600">${item.precio} c/u</p>
              </div>
              
              <div className="flex items-center gap-2 bg-violet-50 rounded-lg p-1">
                <button
                  onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                  className="w-8 h-8 flex items-center justify-center text-violet-700 hover:bg-violet-200 rounded-md transition-colors"
                >
                  -
                </button>
                <span className="font-medium text-violet-950 w-6 text-center">{item.cantidad}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                  className="w-8 h-8 flex items-center justify-center text-violet-700 hover:bg-violet-200 rounded-md transition-colors"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 p-2"
                aria-label="Eliminar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-6 border-t border-violet-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-2xl font-bold text-violet-950">
            Total: <span className="text-violet-700">${total}</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={clearCart}
              className="px-4 py-2 text-sm text-violet-600 hover:text-violet-800 transition-colors"
            >
              Vaciar carrito
            </button>
            <button
              onClick={handleEnviarPedido}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2 shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              Enviar pedido por WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}