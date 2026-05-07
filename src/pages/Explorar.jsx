import { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import AnimeCard from "../components/AnimeCard.jsx";
import Pagination from "../components/Pagination.jsx";
import { useAsync } from "../hooks/useAsync.js";
import { buscarAnime } from "../services/jikan.js";

const LIMITE = 12;

function obtenerParam(parametrosUrl, clave, valorDefecto = "") {
  return parametrosUrl.get(clave) ?? valorDefecto;
}

export default function Explorar() {
  const [parametrosBusqueda, establecerParametrosBusqueda] = useSearchParams();
  const consulta = obtenerParam(parametrosBusqueda, "q", "");
  const tipo = obtenerParam(parametrosBusqueda, "type", "");
  const estado = obtenerParam(parametrosBusqueda, "status", "");
  const clasificacion = obtenerParam(parametrosBusqueda, "rating", "");
  const pagina = Number(obtenerParam(parametrosBusqueda, "page", "1")) || 1;
  const generos = obtenerParam(parametrosBusqueda, "genre", "");

  const [borrador, setBorrador] = useState(() => ({
    consulta,
    tipo,
    estado,
    clasificacion,
  }));

  useEffect(() => {
    setBorrador({
      consulta,
      tipo,
      estado,
      clasificacion,
    });
  }, [consulta, tipo, estado, clasificacion]);

  const deps = useMemo(
    () => [consulta, tipo, estado, clasificacion, pagina, generos],
    [consulta, tipo, estado, clasificacion, pagina, generos],
  );

  const resultado = useAsync(
    ({ signal }) =>
      buscarAnime({
        q: consulta || undefined,
        type: tipo || undefined,
        status: estado || undefined,
        rating: clasificacion || undefined,
        genres: generos || undefined, // Jikan recibe 'genres'
        page: pagina,
        limit: LIMITE,
        signal,
      }),
    deps,
  );

  const paginacion = resultado.data?.pagination;
  const tieneAnterior = paginacion ? paginacion.current_page > 1 : false;
  const tieneSiguiente = Boolean(paginacion?.has_next_page);

  function alRestablecer() {
    setBorrador({
      consulta: "",
      tipo: "",
      estado: "",
      clasificacion: "",
    });
    establecerParametrosBusqueda({ page: "1" });
  }

  function alEnviar(evento) {
    evento.preventDefault();
    const siguientes = new URLSearchParams();
    if (borrador.consulta) siguientes.set("q", borrador.consulta);
    if (borrador.tipo) siguientes.set("type", borrador.tipo);
    if (borrador.estado) siguientes.set("status", borrador.estado);
    if (borrador.clasificacion) siguientes.set("rating", borrador.clasificacion);
    if (generos) siguientes.set("genre", generos); 
    
    siguientes.set("page", "1");
    establecerParametrosBusqueda(siguientes);
  }

  function establecerPagina(siguientePagina) {
    const siguientes = new URLSearchParams(parametrosBusqueda);
    siguientes.set("page", String(siguientePagina));
    establecerParametrosBusqueda(siguientes);
  }

  return (
    <div className="stack">
      <div className="sectionRow">
        <h1 className="sectionTitleText" role="heading" aria-level="1">TITULOS DESTACADOS</h1>
        <span className="muted">busqueda + filtros</span>
      </div>

      <section className="panel" aria-label="Buscador de anime">
        <form onSubmit={alEnviar}>
          <div className="field" style={{ marginBottom: 12 }}>
            <label className="label" htmlFor="q">
              Buscar
            </label>
            <input
              id="q"
              className="input"
              value={borrador.consulta}
              placeholder="Search titles, characters, or studios..."
              onChange={(e) => setBorrador((s) => ({ ...s, consulta: e.target.value }))}
            />
          </div>

          <div className="formRow" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
            <div className="field">
              <label className="label" htmlFor="type">
                Tipo
              </label>
              <select
                id="type"
                className="select"
                value={borrador.tipo}
                onChange={(e) => setBorrador((s) => ({ ...s, tipo: e.target.value }))}
              >
                <option value="">Cualquiera</option>
                <option value="tv">TV</option>
                <option value="movie">Película</option>
                <option value="ova">OVA</option>
                <option value="special">Especial</option>
                <option value="ona">ONA</option>
                <option value="music">Musica</option>
              </select>
            </div>

            <div className="field">
              <label className="label" htmlFor="status">
                Estado
              </label>
              <select
                id="status"
                className="select"
                value={borrador.estado}
                onChange={(e) => setBorrador((s) => ({ ...s, estado: e.target.value }))}
              >
                <option value="">Cualquiera</option>
                <option value="airing">En emisión</option>
                <option value="complete">Completo</option>
                <option value="upcoming">Próximamente</option>
              </select>
            </div>
          </div>

          <div className="toolbar">
            <div className="field" style={{ minWidth: 220 }}>
              <label className="label" htmlFor="rating">
                Rating
              </label>
              <select
                id="rating"
                className="select"
                value={borrador.clasificacion}
                onChange={(e) => setBorrador((s) => ({ ...s, clasificacion: e.target.value }))}
              >
                <option value="">Cualquiera</option>
                <option value="g">G</option>
                <option value="pg">PG</option>
                <option value="pg13">PG-13</option>
                <option value="r17">R - 17+</option>
                <option value="r">R+</option>
                <option value="rx">Rx</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btnPrimary" type="submit">
                Busqueda
              </button>
              <button className="btn" type="button" onClick={alRestablecer}>
                Restablecer
              </button>
            </div>
          </div>
        </form>
      </section>

      {resultado.status === "loading" && <p className="muted">Cargando resultados...</p>}
      {resultado.error && <p className="error">Error al cargar resultados: {resultado.error.message}</p>}

      {resultado.status === "success" && (
        <>
          {!resultado.data?.data || resultado.data.data.length === 0 ? (
            <p className="muted">No se encontraron resultados para tu búsqueda.</p>
          ) : (
            <div className="gridDestacados">
              {resultado.data.data.map((anime) => (
                <AnimeCard key={anime.mal_id} anime={anime} />
              ))}
            </div>
          )}

          <div className="toolbar">
            <Pagination
              page={pagina}
              hasPrev={tieneAnterior}
              hasNext={tieneSiguiente}
              onPrev={() => establecerPagina(pagina - 1)}
              onNext={() => establecerPagina(pagina + 1)}
            />
            <span className="muted">
              {/* CORREGIDO: cambiado .item.total por .items.total */}
              {paginacion?.items?.total ? `Total aprox: ${paginacion.items.total}` : "Total no disponible"}
            </span>
          </div>
        </>
      )}
    </div>
  );
}