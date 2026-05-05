import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { obtenerTopAnime } from "../services/jikan";
import AnimeCard from "../components/AnimeCard";

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  // Obtenemos los animes destacados (Trending/Top)
  const { status, data, error } = useAsync(({ signal }) => obtenerTopAnime({ limit: 12, signal }), ["top"]);  
  const {statusGenres, data: dataGenres, error: errorGenres} = useAsync(({ signal }) => obtenerGeneros({ signal }), ["genres"]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/anime?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="stack">
      <section aria-label="Buscador">
        <form onSubmit={handleSearch} className="searchInputWrap">
          <span className="searchIcon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M10.5 18.5a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16.7 16.7 21 21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <input
            className="searchInput"
            placeholder="Search titles, characters, or studios..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className="chipRow" aria-label="Categorías" style={{ marginTop: 24 }}>
          {['Action', 'Adventure', 'Comedy', 'Drama'].map(genre => (
            <span key={genre} className="chip" onClick={() => navigate(`/anime?genre=${genre.toLowerCase()}`)} role="button">
              {genre}
            </span>
          ))}
        </div>
      </section>

      <section aria-label="Trending">
        <div className="sectionTitle">
          <span className="sectionTitleBar" aria-hidden="true" />
          <span className="sectionTitleText">TENDENCIAS ACTUALES</span>
        </div>
        
        {status === "loading" && <p>Cargando tendencias...</p>}
        {status === "success" && (
          <div className="gridDestacados">
            {data?.data?.slice(0, 6).map((anime) => (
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
        {status === "success" && (
          <div className="gridDestacados">
            {data?.data?.slice(6, 12).map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} />
            ))}
          </div>
        )}
      </section>

      <section aria-label="Discover by genre">
        <div className="sectionTitleText">DESCUBRIR POR GENERO</div>
        <div className="genreGrid">
          {statusGenres === "loading" && <p>Cargando géneros...</p>}
          {statusGenres === "success" && (dataGenres?.data?.map((genre) => (
            <Link key={genre.mal_id} to={`/anime?genre=${genre.name.toLowerCase()}`} className="genreCard">     
            </Link>
          )))}
        </div>
      </section>
    </div>
  );
}