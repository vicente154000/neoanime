import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { obtenerTemporadaActual, obtenerTopAnime, obtenerGeneros } from "../services/jikan";
import AnimeCard from "../components/AnimeCard";
import IconSVG from "../components/IconSVG";

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  // 1. UNIFICAMOS LAS PETICIONES DE ANIME
  // Esto hace que solo haya un estado de carga para la parte principal de la web
  const animeResult = useAsync(async ({ signal }) => {
    const [top, trending] = await Promise.all([
      obtenerTopAnime({signal }),
      obtenerTemporadaActual({ signal })
    ]);
    return { top, trending };
  }, []);

  // 2. PETICIÓN DE GÉNEROS POR SEPARADO (con la señal corregida)
  const genresResult = useAsync(
    ({ signal }) => obtenerGeneros({}, signal), 
    []
  );

  // Desestructuramos para mantener limpio el código
  const { status, data, error } = animeResult;
  const { status: statusGenres, data: dataGenres } = genresResult;

  // Variables de conveniencia
  const mainAnimeData = data?.top?.data?.[0];
  const trendingList = data?.trending?.data?.slice(0, 6) || [];
  const featuredList = data?.top?.data?.slice(1) || [];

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

      {/* BANNER PRINCIPAL */}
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

      {/* TENDENCIAS (TEMPORADA ACTUAL) */}
      <section aria-label="Trending">
        <div className="sectionTitle">
          <span className="sectionTitleBar" aria-hidden="true" />
          <span className="sectionTitleText">TENDENCIAS ACTUALES</span>
        </div>
        
        {status === "loading" && <p className="muted">Cargando tendencias...</p>}
        {status === "error" && <p className="error">No se pudo cargar las tendencias.</p>}
        {status === "success" && (
          <div className="gridDestacados">
            {trendingList.map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} />
            ))}
          </div>
        )}
      </section>

      {/* DESTACADOS (TOP ANIME) EN SCROLL */}
      <section aria-label="Featured titles">
        <div className="sectionTitle sectionTitleRow">
          <span className="sectionTitleBar" aria-hidden="true" />
          <span className="sectionTitleText">TITULOS DESTACADOS</span>
          <Link className="linkTiny" to="/anime" style={{ marginLeft: "auto" }}>
            EXPLORAR TODO
          </Link>
        </div>
        {status === "loading" && <p className="muted">Cargando destacados...</p>}
        {status === "success" && (
            <div className="featured-scroll">
              {featuredList.map((anime) => (
                <div key={anime.mal_id} className="featured-item">
                  <AnimeCard anime={anime} variant="poster" />
                </div>
              ))}
            </div>
          )}
      </section>

      {/* GÉNEROS */}
      <section aria-label="Discover by genre">
        <div className="sectionTitle sectionTitleRow">
          <span className="sectionTitleBar" aria-hidden="true" />
          <div className="sectionTitleText">DESCUBRIR POR GENERO</div>
        </div>
        <div className="genre-chipRow" aria-label="Generos">
          {statusGenres === "loading" && <p className="muted">Cargando géneros...</p>}
          {statusGenres === "success" && dataGenres?.data?.slice(0).map(genre => (
            <span 
              key={genre.mal_id} 
              className="genre-chip" 
              onClick={() => navigate(`/anime?genre=${genre.mal_id}`)} 
              role="button"
            >
              {genre.name}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}