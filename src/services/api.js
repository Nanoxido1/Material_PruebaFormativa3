export const API_URL = import.meta.env.VITE_API_URL

// fetch centralizado de la API. pensado para el cold start del servidor
// en Render (plan free): duerme tras ~15 min y el despertar tarda hasta
// ~1 minuto, así que NO hay timeout corto — la request espera lo que haga
// falta. agrega el token automáticamente cuando hay sesión.
export async function apiFetch(ruta, opciones = {}, mensajeError = 'Ocurrió un error inesperado') {
  const cabeceras = { ...opciones.headers }
  const token = localStorage.getItem('token')
  if (token) {
    cabeceras.Authorization = `Bearer ${token}`
  }

  let respuesta
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      ...opciones,
      headers: cabeceras,
    })
  } catch (e) {
    // TypeError = fallo de red (servidor caído o aún despertando, sin
    // internet): nunca mostrar el error crudo al usuario
    if (e instanceof TypeError) {
      throw new Error(
        'No se pudo conectar con el servidor. Intenta de nuevo en unos segundos.',
        { cause: e },
      )
    }
    throw e
  }

  // 204 = sin contenido (DELETEs): no hay json que leer
  if (respuesta.status === 204) return null

  const datos = await respuesta.json().catch(() => ({}))

  if (!respuesta.ok) {
    // guardamos el status para que la app pueda detectar un 401
    // (sesión expirada) y los errores de negocio (409, 404, etc.)
    const error = new Error(datos.error || mensajeError)
    error.status = respuesta.status
    throw error
  }

  return datos
}
