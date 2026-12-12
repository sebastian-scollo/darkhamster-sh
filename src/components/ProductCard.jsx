import { WHATSAPP } from '../config'

export default function ProductCard({ product }) {
  const { nombre, precio, descripcion, categoria, imagen, disponible } = product

  const mensaje = `Hola! Me interesa: ${nombre} ($${precio})`
  const whatsappLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`

  return (
    <div className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-violet-100">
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

        {/* Overlay AGOTADO */}
        {!disponible && (
          <div className="absolute inset-0 bg-violet-950/70 flex items-center justify-center">
            <span className="bg-amber-400 text-violet-950 px-6 py-2 rounded-full font-bold text-lg tracking-wide shadow-lg rotate-[-6deg]">
              AGOTADO
            </span>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-violet-950">{nombre}</h3>
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{descripcion}</p>
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-violet-100">
          <span className="text-xl font-bold text-violet-700">${precio}</span>
          {disponible ? (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Consultar
            </a>
          ) : (
            <span className="bg-gray-200 text-gray-500 px-4 py-2 rounded-lg text-sm font-medium cursor-not-allowed">
              No disponible
            </span>
          )}
        </div>
      </div>
    </div>
  )
}