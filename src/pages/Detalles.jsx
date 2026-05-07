import { Link, useParams, useNavigate } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { obtenerAnimePorId, obtenerPersonajesAnime, obtenerImagenesAnime } from "../services/jikan";
import { posterAnime, tituloAnime, unirGeneros } from "../utils/anime";

export default function Detalles() {
  const { id } = useParams();
  const navigate = useNavigate();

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

  if (result.status === "loading") return <p className="muted" role="status" aria-live="polite">Cargando detalle…</p>;
  if (result.status === "error") return <p className="error" role="alert">No se pudo cargar el detalle.</p>;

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

  const characters = result.data?.chars?.data ?? [];
  const pictures = result.data?.pics?.data ?? [];

  return (
    <div className="stack">
      { /* Seccion imagen y detalles  principales para el anime */ }
      <section className="detailHero" aria-labelledby="detail-title">
        <img className="detailHeroImg" src={poster} alt="" />
        <div className="detailHeroOverlay" aria-hidden="true" />

        <div className="detailHeroInner">
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <span className="muted" style={{ fontSize: 12, letterSpacing: 1.2, textTransform: "uppercase" }}>
              {(anime.type ?? "—").toString()} • {year} • {rating}
            </span>
          </div>

          <h1 id="detail-title" className="detailTitle">
            {title}
          </h1>

          <div className="metaRow" style={{ fontSize: 14 }}>
            <span className="pill">
              <span className="rating">★</span> {score}
            </span>
            <span className="pill">{episodes} eps</span>
            <span className="pill">{status}</span>
            {genres ? <span className="pill">{genres}</span> : null}
          </div>

          <div className="heroActions">
            <button type="button" className="btn" onClick={() => navigate(-1)}>
              ← Atras
            </button>
            {anime.url ? (
              <a className="btn btnPrimary" href={anime.url} target="_blank" rel="noreferrer">
                Leer más <span className="sr-only">(Se abre en otra pestaña)</span>
              </a>
            ) : null}
          </div>
        </div>
      </section>

      { /* Sinopsis */ }
      <section className="panel" aria-label="Synopsis">
        <div className="detailSectionTitle" style={{ marginBottom: 12 }}>
          Sinopsis
        </div>
        <p className="muted" style={{ margin: 0, lineHeight: 1.65 }}>
          {anime.synopsis || "Sinopsis no disponible."}
        </p>
        {anime.background ? (
          <p className="detailBackground">{anime.background}</p>
        ) : null}
      </section>

      { /* Personajes */ }
      {characters.length > 0 ? (
        <section className="detailSection">
          <h2 className="detailSectionTitle">Personajes</h2>
          <div className="gridCards">
            {characters.slice(0, 12).map((char) => (
              <article key={char.character?.mal_id ?? char.mal_id} className="characterCard">
                <img
                  className="characterImg"
                  src={char.character?.images?.jpg?.image_url ?? char.images?.jpg?.image_url}
                  alt=""
                  loading="lazy"
                />
                <div className="characterInfo">
                  <strong className="characterName">
                    {char.character?.name ?? char.name}
                  </strong>
                  <span className="characterRole">
                    {char.role ?? ""}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      { /* Galeria */ }
      {pictures.length > 0 ? (
        <section className="detailSection">
          <h2 className="detailSectionTitle">Galería</h2>
          <div className="galleryGrid">
            {pictures.slice(0, 12).map((pic, idx) => (
              <img
                key={pic.jpg?.image_url ?? idx}
                className="galleryImg"
                src={pic.jpg?.image_url ?? pic.image_url}
                alt={`${title} ${idx + 1}`}
                loading="lazy"
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
