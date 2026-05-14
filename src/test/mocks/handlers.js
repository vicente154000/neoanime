import { http, HttpResponse } from "msw";
import {
  mockTopAnimeResponse,
  mockSeasonNowResponse,
  mockGenresResponse,
  mockAnimeFullResponse,
  mockCharactersResponse,
  mockPicturesResponse,
  mockSearchResponse,
  mockEmptySearchResponse,
} from "./data";

const BASE = "https://api.jikan.moe/v4";

export const handlers = [
  // GET /top/anime
  http.get(`${BASE}/top/anime`, ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page")) || 1;
    const limit = Number(url.searchParams.get("limit")) || 12;

    return HttpResponse.json({
      ...mockTopAnimeResponse,
      pagination: {
        ...mockTopAnimeResponse.pagination,
        current_page: page,
      },
    });
  }),

  // GET /seasons/now
  http.get(`${BASE}/seasons/now`, () => {
    return HttpResponse.json(mockSeasonNowResponse);
  }),

  // GET /genres/anime
  http.get(`${BASE}/genres/anime`, () => {
    return HttpResponse.json(mockGenresResponse);
  }),

  // GET /anime/:id/full
  http.get(`${BASE}/anime/:id/full`, ({ params }) => {
    const { id } = params;

    if (id === "404" || id === "99999") {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json({
      ...mockAnimeFullResponse,
      data: { ...mockAnimeFullResponse.data, mal_id: Number(id) },
    });
  }),

  // GET /anime/:id/characters
  http.get(`${BASE}/anime/:id/characters`, () => {
    return HttpResponse.json(mockCharactersResponse);
  }),

  // GET /anime/:id/pictures
  http.get(`${BASE}/anime/:id/pictures`, () => {
    return HttpResponse.json(mockPicturesResponse);
  }),

  // GET /anime (search)
  http.get(`${BASE}/anime`, ({ request }) => {
    const url = new URL(request.url);
    const q = url.searchParams.get("q");

    if (!q || q.trim() === "") {
      return HttpResponse.json(mockEmptySearchResponse);
    }

    return HttpResponse.json(mockSearchResponse);
  }),
];
