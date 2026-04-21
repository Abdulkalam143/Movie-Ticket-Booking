const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const ORIGINAL_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

// Attempt to get API key from env, but if it's missing or placeholder, fallback to empty to avoid crashing immediately
// The user MUST provide this in .env
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';

const fetchFromTMDB = async (endpoint, params = '') => {
  if (!API_KEY || API_KEY === 'your_tmdb_api_key_here') {
    console.error("TMDB API Key is missing. Please add VITE_TMDB_API_KEY to your .env file.");
    return { results: [] }; // Fail gracefully
  }
  
  try {
    const response = await fetch(`${BASE_URL}${endpoint}?api_key=${API_KEY}&language=en-US${params}`);
    if (!response.ok) {
      throw new Error(`TMDB API Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching from TMDB:", error);
    return { results: [] };
  }
};

// Map TMDB structure to our app's expected structure
const formatMovie = (m) => ({
  id: m.id.toString(),
  title: m.title,
  image: m.poster_path ? `${IMAGE_BASE_URL}${m.poster_path}` : 'https://placehold.co/800x1200?text=No+Poster',
  backdrop: m.backdrop_path ? `${ORIGINAL_IMAGE_BASE_URL}${m.backdrop_path}` : null,
  rating: m.vote_average ? parseFloat(m.vote_average.toFixed(1)) : 0,
  votes: m.vote_count ? `${(m.vote_count / 1000).toFixed(1)}K` : '0',
  format: "2D, 3D, IMAX", // Mocking since TMDB doesn't provide this easily
  language: m.original_language === 'en' ? 'English' : m.original_language === 'hi' ? 'Hindi' : 'English', // Simplification
  genre: "Action, Drama", // We will fetch real genres later if needed, hardcoding for list view to save API calls
  duration: "2h 15m", // Mock duration for lists
  releaseDate: m.release_date,
  about: m.overview,
  category: "Trending" // Default
});

export const getNowPlaying = async (region = 'IN') => {
  const data = await fetchFromTMDB('/movie/now_playing', `&page=1&region=${region}`);
  return data.results.map(formatMovie);
};

export const getTrending = async (region = 'IN') => {
  // Trending doesn't natively support region in TMDB, but we can pass it anyway or just rely on global trending.
  // Actually, TMDB '/trending' ignores region. We will use '/movie/popular' with region for a localized trending effect.
  const data = await fetchFromTMDB('/movie/popular', `&page=1&region=${region}`);
  return data.results.map(formatMovie);
};

export const getUpcoming = async (region = 'IN') => {
  const data = await fetchFromTMDB('/movie/upcoming', `&page=1&region=${region}`);
  return data.results.map(formatMovie);
};

export const searchMovies = async (query) => {
  if (!query) return [];
  const data = await fetchFromTMDB('/search/movie', `&query=${encodeURIComponent(query)}`);
  return data.results.map(formatMovie);
};

export const getMovieDetails = async (id) => {
  if (!API_KEY || API_KEY === 'your_tmdb_api_key_here') return null;

  try {
    // Fetch details, credits, and videos concurrently
    const [detailsRes, creditsRes, videosRes] = await Promise.all([
      fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`),
      fetch(`${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`),
      fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`)
    ]);

    const details = await detailsRes.json();
    const credits = await creditsRes.json();
    const videos = await videosRes.json();

    const trailer = videos.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube');

    return {
      id: details.id.toString(),
      title: details.title,
      image: details.poster_path ? `${IMAGE_BASE_URL}${details.poster_path}` : 'https://placehold.co/800x1200?text=No+Poster',
      backdrop: details.backdrop_path ? `${ORIGINAL_IMAGE_BASE_URL}${details.backdrop_path}` : null,
      rating: details.vote_average ? parseFloat(details.vote_average.toFixed(1)) : 0,
      votes: details.vote_count ? `${(details.vote_count / 1000).toFixed(1)}K` : '0',
      format: "2D, 3D, IMAX", 
      language: details.original_language === 'en' ? 'English' : 'Hindi',
      genre: details.genres ? details.genres.map(g => g.name).join(', ') : "Action, Drama",
      duration: details.runtime ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m` : "2h 15m",
      releaseDate: details.release_date,
      about: details.overview,
      trailerUrl: trailer ? `https://www.youtube.com/embed/${trailer.key}` : null,
      cast: credits.cast?.slice(0, 10).map(c => ({
        name: c.name,
        role: c.character,
        image: c.profile_path ? `${IMAGE_BASE_URL}${c.profile_path}` : 'https://placehold.co/200x200?text=No+Image'
      })) || [],
      crew: credits.crew?.filter(c => c.job === 'Director' || c.job === 'Producer').slice(0, 5).map(c => ({
        name: c.name,
        role: c.job,
        image: c.profile_path ? `${IMAGE_BASE_URL}${c.profile_path}` : 'https://placehold.co/200x200?text=No+Image'
      })) || []
    };
  } catch (err) {
    console.error("Error fetching movie details:", err);
    return null;
  }
};
