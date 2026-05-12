import { Link } from "react-router-dom";
import { posterAnime } from "../utils/anime";

const variants = {
  poster: {
    showTitle: true,
    showMeta: false,
  },
  full: {
    showTitle: true,
    showMeta: true,
  },
};

export default function AnimeCard({ anime, variant = "full" }) {
  const config = variants[variant] ?? variants.full;
  const img = posterAnime(anime);
  const titulo = anime.title ?? anime.title_english ?? anime.title_japanese ?? "Anime";
  const puntuacion = anime.score ?? "—";
  const anio = anime.year ?? (anime.aired?.prop?.from?.year ?? "—");
  const tipo = anime.type ?? "—";

  return (
    <Link
      to={`/anime/${anime.mal_id}`}
      className="cardGridItem"
      aria-label={`Ver detalles de ${titulo}`}
    >
      <img src={img} alt={config.showTitle ? `Poster de ${titulo}` : ""} loading="lazy" />
      {config.showTitle && (
        <div className="cardGridBody">
          <h3 className="cardGridTitle">{titulo}</h3>
          {config.showMeta && (
            <div className="metaRow">
              <span className="pill">
                <span className="rating">★</span> {puntuacion}
              </span>
              <span className="pill">{tipo}</span>
              <span className="pill">{anio}</span>
            </div>
          )}
        </div>
      )}
    </Link>
  );
}