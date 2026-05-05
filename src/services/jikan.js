const URL_BASE_JIKAN = 'https://api.jikan.moe/v4'

function construirUrl(ruta, parametros) {
  const url = new URL(`${URL_BASE_JIKAN}${ruta}`);
  if (parametros) {
    for (const [clave, valor] of Object.entries(parametros)) {
      if (valor === undefined || valor === null || valor === "") continue;
      url.searchParams.set(clave, String(valor));
    }
  }
  return url;
}

async function obtenerJikan(ruta, { params: parametros, signal: senal } = {}) {
  const url = construirUrl(ruta, parametros);
  const respuesta = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal: senal, // Esto va a servir mas adelante para cancelar la peticion asincrona si se desmonta el componente.
  });

  if (!respuesta.ok) {
    let detalles = "";
    try {
      detalles = await respuesta.text();
    } catch {
      // ignorar
    }
    throw new Error(
      `Jikan error ${respuesta.status} ${respuesta.statusText}${detalles ? ` - ${detalles}` : ""}`
    );
  }

  return respuesta.json();
}


export async function obtenerTopAnime({ page = 1, limit = 12, signal } = {}) {
  // Construimos el objeto de parámetros internamente
  const parametros = { page, limit };
  return obtenerJikan('/top/anime', { params: parametros, signal });
}

export async function obtenerTemporadaActual(opciones = {}) {
  // TODO
}

export async function buscarAnime(opciones = {}) {
  // TODO
}

export async function obtenerAnimePorId(opciones = {}) {
  // TODO
}

export async function obtenerPersonajesAnime(opciones = {}) {
  // TODO
}

export async function obtenerImagenesAnime(opciones = {}) {
  // TODO
}

export async function obtenerGeneros(opciones = {}) {
  return obtenerJikan('/genres/anime', { params: opciones });
}
