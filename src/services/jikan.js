const BASE_URL = 'https://api.jikan.moe/v4'

function buildUrl(path, params) {
  const url = new URL(`${BASE_URL}${path}`);
  if (params) {
    for (const [key, val] of Object.entries(params)) {
      if (val === undefined || val === null || val === "") continue;
      url.searchParams.set(key, String(val));
    }
  }
  return url;
}

async function fetchJikan(path, { params, signal } = {}) {
  const url = buildUrl(path, params);
  const res = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  if (!res.ok) {
    let body = "";
    try { 
      body = await res.text(); 
    } catch { /* ignore */ }
    throw new Error(`Jikan error ${res.status} ${res.statusText}${body ? ` - ${body}` : ""}`);
  }

  return res.json();
}

export async function obtenerTopAnime({ page = 1, limit = 12, signal } = {}) {
  return fetchJikan("/top/anime", { params: { page, limit }, signal });
}

export async function obtenerTemporadaActual({ page = 1, limit = 12, signal } = {}) {
  return fetchJikan("/seasons/now", { params: { page, limit }, signal });
}

export async function obtenerAnimePorId({ id, signal } = {}) {
  return fetchJikan(`/anime/${id}/full`, { signal });
}

export async function obtenerPersonajesAnime({ id, signal } = {}) {
  return fetchJikan(`/anime/${id}/characters`, { signal });
}

export async function obtenerImagenesAnime({ id, signal } = {}) {
  return fetchJikan(`/anime/${id}/pictures`, { signal });
}

export async function buscarAnime({
  q, 
  page = 1, 
  limit = 12, 
  type, 
  status, 
  rating,
  genres,
  order_by = "score", 
  sort = "desc", 
  signal,
} = {}) {
  return fetchJikan("/anime", {
    params: { q, page, limit, type, status, rating, genres, order_by, sort },
    signal,
  });
}

export async function obtenerGeneros(opciones = {}, signal) {
  return fetchJikan('/genres/anime', {signal });
}
