/**
 * Datos mock para los tests, basados en la estructura real de la API Jikan v4.
 * @see https://docs.api.jikan.moe/
 */

export const mockAnime = {
  mal_id: 1,
  url: "https://myanimelist.net/anime/1",
  title: "Cowboy Bebop",
  title_english: "Cowboy Bebop",
  title_japanese: "カウボーイビバップ",
  type: "TV",
  episodes: 26,
  status: "Finished Airing",
  score: 8.75,
  year: 1998,
  rating: "R",
  synopsis:
    "Spike Spiegel, a bounty hunter with a dark past, travels across the solar system with his partners.",
  background: "Considered one of the greatest anime of all time.",
  images: {
    jpg: {
      image_url: "https://cdn.myanimelist.net/images/anime/4/19644.jpg",
      small_image_url: "https://cdn.myanimelist.net/images/anime/4/19644s.jpg",
      large_image_url: "https://cdn.myanimelist.net/images/anime/4/19644l.jpg",
    },
    webp: {
      image_url: "https://cdn.myanimelist.net/images/anime/4/19644.webp",
      small_image_url: "https://cdn.myanimelist.net/images/anime/4/19644s.webp",
      large_image_url: "https://cdn.myanimelist.net/images/anime/4/19644l.webp",
    },
  },
  genres: [
    { mal_id: 1, name: "Action", type: "anime" },
    { mal_id: 2, name: "Adventure", type: "anime" },
    { mal_id: 5, name: "Drama", type: "anime" },
    { mal_id: 24, name: "Sci-Fi", type: "anime" },
  ],
  aired: {
    prop: {
      from: { year: 1998 },
      to: { year: 1999 },
    },
  },
};

export const mockAnime2 = {
  mal_id: 2,
  url: "https://myanimelist.net/anime/2",
  title: "Hunter x Hunter",
  type: "TV",
  episodes: 148,
  status: "Finished Airing",
  score: 9.04,
  year: 2011,
  rating: "PG-13",
  synopsis: "A young boy embarks on a journey to become a Hunter.",
  images: {
    jpg: {
      image_url: "https://cdn.myanimelist.net/images/anime/2/203.jpg",
      large_image_url: "https://cdn.myanimelist.net/images/anime/2/203l.jpg",
    },
    webp: {
      image_url: "https://cdn.myanimelist.net/images/anime/2/203.webp",
      large_image_url: "https://cdn.myanimelist.net/images/anime/2/203l.webp",
    },
  },
  genres: [
    { mal_id: 1, name: "Action", type: "anime" },
    { mal_id: 10, name: "Fantasy", type: "anime" },
  ],
};

export const mockAnime3 = {
  mal_id: 3,
  title: "Naruto",
  type: "TV",
  episodes: 220,
  score: 7.99,
  year: 2002,
  images: {
    jpg: {
      image_url: "https://cdn.myanimelist.net/images/anime/3/203.jpg",
      large_image_url: "https://cdn.myanimelist.net/images/anime/3/203l.jpg",
    },
  },
};

export const mockTopAnimeResponse = {
  data: [mockAnime, mockAnime2, mockAnime3],
  pagination: {
    current_page: 1,
    has_next_page: true,
    items: { total: 3 },
  },
};

export const mockSeasonNowResponse = {
  data: [mockAnime2, mockAnime3],
};

export const mockGenresResponse = {
  data: [
    { mal_id: 1, name: "Action", count: 100 },
    { mal_id: 2, name: "Adventure", count: 80 },
    { mal_id: 5, name: "Drama", count: 60 },
    { mal_id: 10, name: "Fantasy", count: 90 },
    { mal_id: 24, name: "Sci-Fi", count: 50 },
  ],
};

export const mockCharactersResponse = {
  data: [
    {
      character: {
        mal_id: 1,
        name: "Spike Spiegel",
        images: {
          jpg: { image_url: "https://cdn.myanimelist.net/images/characters/1.jpg" },
        },
      },
      role: "Main",
    },
    {
      character: {
        mal_id: 2,
        name: "Faye Valentine",
        images: {
          jpg: { image_url: "https://cdn.myanimelist.net/images/characters/2.jpg" },
        },
      },
      role: "Main",
    },
  ],
};

export const mockPicturesResponse = {
  data: [
    { jpg: { image_url: "https://cdn.myanimelist.net/images/anime/4/19644-1.jpg" } },
    { jpg: { image_url: "https://cdn.myanimelist.net/images/anime/4/19644-2.jpg" } },
  ],
};

export const mockAnimeFullResponse = {
  data: {
    ...mockAnime,
    relations: [],
    themes: [],
    external: [],
  },
};

export const mockSearchResponse = {
  data: [mockAnime, mockAnime2],
  pagination: {
    current_page: 1,
    has_next_page: false,
    items: { total: 2 },
  },
};

export const mockEmptySearchResponse = {
  data: [],
  pagination: {
    current_page: 1,
    has_next_page: false,
    items: { total: 0 },
  },
};
