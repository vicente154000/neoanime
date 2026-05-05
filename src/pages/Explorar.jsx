import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {useNavigate } from "react-router-dom";
import AnimeCard from "../components/AnimeCard.jsx";
import Pagination from "../components/Pagination.jsx";
import { useAsync } from "../hooks/useAsync.js";
import { buscarAnime } from "../services/jikan.js";

const LIMITE = 12;

function obtenerParam(parametrosUrl, clave, valorDefecto = "") {
  return parametrosUrl.get(clave) ?? valorDefecto;
}


export default function Explorar() {

  const navigate = useNavigate();
  
  const [parametrosBusqueda, establecerParametrosBusqueda] = useSearchParams();
  const consulta = obtenerParam(parametrosBusqueda, "q", "");
  const tipo = obtenerParam(parametrosBusqueda, "type", "");
  const estado = obtenerParam(parametrosBusqueda, "status", "");
  const clasificacion = obtenerParam(parametrosBusqueda, "rating", "");
  const pagina = Number(obtenerParam(parametrosBusqueda, "page", "1")) || 1;
  
  // TODO: Página de búsqueda con filtros y resultados

  const [borrador, setBorrador] = useState(() => ({
    consulta,
    tipo,
    estado,
    clasificacion,
  }));


  function alEnviar(evento) {
    evento.preventDefault();
    const siguientes = new URLSearchParams();
    if (borrador.consulta) siguientes.set("q", borrador.consulta);
    if (borrador.tipo) siguientes.set("type", borrador.tipo);
    if (borrador.estado) siguientes.set("status", borrador.estado);
    if (borrador.clasificacion) siguientes.set("rating", borrador.clasificacion);
    siguientes.set("page", "1");
    establecerParametrosBusqueda(siguientes);
  }

  const deps = useMemo(
    () => [consulta, tipo, estado, clasificacion, pagina],
    [consulta, tipo, estado, clasificacion, pagina],
  );
  
  return (
    <div className="stack">
      <div className="sectionRow">
        <div className="sectionTitleText">TITULOS DESTACADOS</div>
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

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn btnPrimary" type="submit">
                Busqueda
              </button>
              <Link className="btn" to="/anime">
                Restablecer
              </Link>
            </div>
          </div>
        </form>
      </section>
    </div>
  )
}
