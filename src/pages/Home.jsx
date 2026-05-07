import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { obtenerTemporadaActual, obtenerTopAnime } from "../services/jikan";
import AnimeCard from "../components/AnimeCard";
import IconSVG from "../components/IconSVG";
import { obtenerGeneros } from "../services/jikan";

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  // Obtenemos los animes destacados (Trending/Top)
  const { status, data } = useAsync(({ signal }) => obtenerTopAnime({ signal }), ["top"]);  
  const { statusTrending, data: dataTrending } = useAsync(({ signal }) => obtenerTemporadaActual({ signal }), ["trending"]);
  const { statusGenres, data: dataGenres } = useAsync(
    ({ signal }) => obtenerGeneros({ signal }), // Añade el filtro aquí
    ["genres"]
  );
  const mainAnimeData = data?.data?.[0];
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/anime?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="stack">
      <section aria-label="Buscador" className="searchSection">
        <form onSubmit={handleSearch} className="searchInputWrap">
          <IconSVG name="search" size={18} className="searchIcon" />
          <input
            className="searchInput"
            placeholder="Search titles, characters, or studios..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
      </section>

      <section aria-label="mainAnime">
        {status === "success" && mainAnimeData && (
          <Link 
            to={`/anime/${mainAnimeData.mal_id}`} 
            className="mainAnime"
            style={{ 
              backgroundImage: `url(${mainAnimeData.images?.webp?.large_image_url || mainAnimeData.images?.jpg?.large_image_url})` 
            }}
          >
            <div className="mainAnimeOverlay">
              <div className="mainAnimeBadge"><h1>MÁS POPULAR</h1></div>
              <h2 className="mainAnimeTitle">{mainAnimeData.title}</h2>
              <p className="mainAnimeMeta">
                {mainAnimeData.type} • {mainAnimeData.score || 'N/A'} ⭐ • {mainAnimeData.episodes || '?'} EPS
              </p>
            </div>
          </Link>
        )}
      </section>

      <section aria-label="Trending">
        <div className="sectionTitle">
          <span className="sectionTitleBar" aria-hidden="true" />
          <span className="sectionTitleText">TENDENCIAS ACTUALES</span>
        </div>
        
        {statusTrending === "loading" && <p>Cargando tendencias...</p>}
        {statusTrending === "error" && <p className="error">No se pudo cargar las tendencias.</p>}
        {statusTrending === "success" && (
          <div className="gridDestacados">
            {dataTrending?.data?.slice(0, 6).map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} />
            ))}
          </div>
        )}
      </section>

      <section aria-label="Featured titles">
        <div className="sectionRow">
          <div className="sectionTitleText">TITULOS DESTACADOS</div>
            <Link className="linkTiny" to="/anime">
              EXPLORAR TODO
            </Link>
        </div>
        {status === "loading" && <p>Cargando destacados...</p>}
        {status === "error" && <p className="error">Error al cargar destacados.</p>}
        {status === "success" && (
            /* Nuevo contenedor para el scroll horizontal */
            <div className="featured-scroll">
              {data?.data?.slice(1).map((anime) => (
                <div key={anime.mal_id} className="featured-item">
                  <AnimeCard anime={anime} />
                </div>
              ))}
            </div>
          )}
      </section>

      <section aria-label="Discover by genre">
        <div className="sectionTitleText">DESCUBRIR POR GENERO</div>
        <div className="genre-chipRow" aria-label="Generos">
          {statusGenres === "loading" && <p>Cargando géneros...</p>}
          {statusGenres === "error" && <p className="error">Error al cargar géneros...</p>}
          {dataGenres?.data?.map(genre => (
            <span key={genre.mal_id} className="genre-chip" onClick={() => navigate(`/anime?genre=${genre.mal_id}`)} role="button">
              {genre.name}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}