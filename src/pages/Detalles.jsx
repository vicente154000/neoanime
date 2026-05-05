import { Link, useParams } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { obtenerAnimePorId, obtenerPersonajesAnime, obtenerImagenesAnime } from "../services/jikan";
import { posterAnime, tituloAnime, unirGeneros } from "../utils/anime";

export default function Detalles() {
  const { id } = useParams();

  const result = useAsync(
    async ({ signal }) => {
      // Hacemos las 3 llamadas en paralelo con Promise.all.
      // Las de personajes e imágenes tienen catch() para que
      // si fallan no tumben toda la página; el detalle principal
      // es lo único realmente necesario.
      const [detail, chars, pics] = await Promise.all([
        obtenerAnimePorId({ id, signal }),
        obtenerPersonajesAnime({ id, signal }).catch(() => null),
        obtenerImagenesAnime({ id, signal }).catch(() => null),
      ]);
      return { detail, chars, pics };
    },
    [id],
  );

  if (result.status === "loading") return <p className="muted">Cargando detalle…</p>;
  if (result.status === "error") return <p className="error">No se pudo cargar el detalle.</p>;

  const anime = result.data?.detail?.data;
  if (!anime) return <p className="muted">No encontrado.</p>;

  const title = tituloAnime(anime);
  const poster = posterAnime(anime);
  const genres = unirGeneros(anime);
  const score = anime.score ?? "—";
  const year = anime.year ?? (anime.aired?.prop?.from?.year ?? "—");
  const episodes = anime.episodes ?? "—";
  const status = anime.status ?? "—";
  const rating = anime.rating ?? "—";
  const trailer = anime.trailer?.url;

  const characters = result.data?.chars?.data ?? [];
  const pictures = result.data?.pics?.data ?? [];

  return (
    <div>
      <Link to="/anime">Volver</Link>
      <h2>{title}</h2>
      {poster && <img src={poster} alt={title} style={{ maxWidth: 200 }} />}
      <p>{anime.synopsis || "Sin sinopsis disponible."}</p>
      <p>⭐ {anime.score ?? "—"} | {anime.episodes ?? "—"} episodios | {genres || "Sin género"}</p>
    </div>
  );
}
