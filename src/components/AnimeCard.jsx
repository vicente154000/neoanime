import { Link } from 'react-router-dom';
import { tituloAnime, posterAnime } from '../utils/anime';

export default function AnimeCard({ anime }) {
  // Usamos las utilidades que ya tienes en utils/anime.js
  const titulo = tituloAnime(anime);
  const imagen = posterAnime(anime);

  return (
    <Link to={`/anime/${anime.mal_id}`} className="animeCard" style={{ display: 'block', marginBottom: '20px' }}>
      <div className="animeCardPoster" style={{ borderRadius: '8px', overflow: 'hidden', backgroundColor: '#2a2a2a' }}>
        <img 
          src={imagen} 
          alt={titulo} 
          style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover' }} 
        />
      </div>
      <div className="animeCardInfo">
        <h3 style={{ fontSize: '1rem', margin: '8px 0' }}>{titulo}</h3>
        <p style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{anime.type}</p>
      </div>
    </Link>
  );
}