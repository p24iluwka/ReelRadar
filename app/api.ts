import axios from "axios";

const API_KEY = "3ab7cc80eafaac7b5b69d55798d83f7f";
const BASE_URL = "https://api.themoviedb.org/3";

export const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: "uk-UA",
  },
});

export const GENRES_MAP: Record<number, string> = {
  28: "Бойовик",
  12: "Пригоди",
  16: "Мультфільм",
  35: "Комедія",
  80: "Кримінал",
  99: "Документальний",
  18: "Драма",
  10751: "Сімейний",
  14: "Фентезі",
  36: "Історія",
  27: "Жахи",
  10402: "Музика",
  9648: "Детектив",
  10749: "Мелодрама",
  878: "Фантастика",
  10770: "ТБ фільм",
  53: "Трилер",
  10752: "Військовий",
  37: "Вестерн",
};

export const getTrendingMovies = async () => {
  try {
    const response = await tmdbApi.get("/trending/movie/day");
    return response.data.results;
  } catch (error) {
    return [];
  }
};

export const getPopularMovies = async () => {
  try {
    const response = await tmdbApi.get("/movie/popular");
    return response.data.results;
  } catch (error) {
    return [];
  }
};

export const getMovieDetails = async (id: string) => {
  try {
    const response = await tmdbApi.get(`/movie/${id}`, {
      params: {
        append_to_response: "credits,videos",
      },
    });
    return response.data;
  } catch (error) {
    return null;
  }
};

export const searchMovies = async (query: string) => {
  if (!query) return [];
  try {
    const response = await tmdbApi.get("/search/movie", {
      params: {
        query: query,
        include_adult: false,
      },
    });
    return response.data.results;
  } catch (error) {
    return [];
  }
};
