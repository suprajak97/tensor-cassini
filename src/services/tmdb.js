const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const MOCK_MOVIES = [
  {
    id: 1,
    title: "Tensor Cassini: Beyond the Horizon",
    poster_path: null,
    release_date: "2024-03-16",
    vote_average: 9.8,
  },
  {
    id: 2,
    title: "The Agentic Revolution",
    poster_path: null,
    release_date: "2024-02-10",
    vote_average: 8.5,
  },
  {
    id: 3,
    title: "Glassmorphism: The Art of Transparency",
    poster_path: null,
    release_date: "2023-12-05",
    vote_average: 9.2,
  },
  {
    id: 4,
    title: "Vite Velocity: Faster than Sound",
    poster_path: null,
    release_date: "2024-01-20",
    vote_average: 7.9,
  }
];

export const getPopularMovies = async (page = 1) => {
  if (!API_KEY) {
    console.warn('TMDB API Key is missing. Using mock data.');
    return MOCK_MOVIES;
  }
  
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`);
  if (!response.ok) throw new Error(`TMDB Error: ${response.status} ${response.statusText}`);
  
  const data = await response.json();
  return data.results;
};

export const getTrendingMovies = async (page = 1) => {
  if (!API_KEY) return MOCK_MOVIES;
  const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}&page=${page}`);
  if (!response.ok) throw new Error(`TMDB Error: ${response.status} ${response.statusText}`);
  const data = await response.json();
  return data.results;
};

export const getGenres = async () => {
  if (!API_KEY) return [{ id: 1, name: "Action" }, { id: 2, name: "Sci-Fi" }];
  const response = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`);
  if (!response.ok) throw new Error(`TMDB Error: ${response.status} ${response.statusText}`);
  const data = await response.json();
  return data.genres;
};

export const getMovieVideos = async (movieId) => {
  if (!API_KEY) return null;
  const response = await fetch(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`);
  if (!response.ok) return null;
  const data = await response.json();
  return data.results.find(v => v.type === "Trailer" && v.site === "YouTube");
};

export const searchMovies = async (query, page = 1) => {
  if (!API_KEY) {
    console.warn('TMDB API Key is missing. Searching mock data.');
    return MOCK_MOVIES.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
  }
  if (!query) return [];

  const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`);
  if (!response.ok) throw new Error(`TMDB Error: ${response.status} ${response.statusText}`);

  const data = await response.json();
  return data.results;
};
