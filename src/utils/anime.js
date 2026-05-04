export function tituloAnime(anime) {
  return anime?.title ?? anime?.title_english ?? anime?.title_japanese ?? "Anime";
}

export function posterAnime(anime) {
  const imgs = anime?.images;
  return (
    imgs?.webp?.large_image_url ||
    imgs?.jpg?.large_image_url ||
    imgs?.webp?.image_url ||
    imgs?.jpg?.image_url ||
    ""
  );
}

export function unirGeneros(anime) {
  const genres = anime?.genres ?? [];
  return genres.map((g) => g.name).filter(Boolean).join(", ");
}
