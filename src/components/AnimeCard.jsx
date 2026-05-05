import { Link } from 'react-router-dom';
import { tituloAnime, posterAnime } from '../utils/anime';

export default function AnimeCard({ anime }) {
  // Usamos las utilidades que ya tienes en utils/anime.js
  const titulo = tituloAnime(anime);
  const imagen = posterAnime(anime);

  return (
    <Link to={`/anime/${anime.mal_id}`} className="animeCard">
      <div className="animeCardPoster">
        <img 
          src={imagen} 
          alt={titulo}
        />
      </div>
      <div className="animeCardInfo">
        <h3>{titulo}</h3>
        <p>{anime.type}</p>
      </div>
    </Link>
  );
}