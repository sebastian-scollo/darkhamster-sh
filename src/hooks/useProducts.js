import { useEffect, useState } from 'react'
import { API_URL } from '../config'

export function useProducts() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelado = false

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status)
        return res.json()
      })
      .then((data) => {
        if (cancelado) return
        if (!data.ok) throw new Error(data.error || 'Respuesta inválida')
        setProductos(data.productos || [])
        setCargando(false)
      })
      .catch((err) => {
        if (cancelado) return
        console.error('Error cargando productos:', err)
        setError(err.message)
        setCargando(false)
      })

    return () => { cancelado = true }
  }, [])

  return { productos, cargando, error }
}