import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Filter, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { LocationContext } from '../context/LocationContext';
import { getNowPlaying } from '../services/tmdbApi';
import './Movies.css';
import './Home.css'; // Reuse movie card styles

export default function Movies() {
  const navigate = useNavigate();
  const { location } = useContext(LocationContext);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [activeLang, setActiveLang] = useState('All');
  const [activeGenre, setActiveGenre] = useState('All');
  const [activeFormat, setActiveFormat] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');

  const languages = ['All', 'English', 'Hindi', 'Tamil', 'Telugu'];
  const genres = ['All', 'Action', 'Adventure', 'Sci-Fi', 'Animation', 'Biography', 'Comedy', 'Drama'];
  const formats = ['All', '2D', '3D', 'IMAX 2D', 'IMAX 3D'];

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const data = await getNowPlaying(location.region);
        setMovies(data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [location.region]);

  // Filter and sort logic
  let filtered = [...movies];

  if (activeLang !== 'All') {
    filtered = filtered.filter(m => m.language.includes(activeLang));
  }
  if (activeGenre !== 'All') {
    filtered = filtered.filter(m => m.genre.includes(activeGenre));
  }
  if (activeFormat !== 'All') {
    filtered = filtered.filter(m => m.format.includes(activeFormat));
  }

  if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'releaseDate') {
    filtered.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
  } else {
    filtered.sort((a, b) => {
      const parseVotes = v => parseFloat(v.replace('K', '')) * (v.includes('K') ? 1000 : 1);
      return parseVotes(b.votes) - parseVotes(a.votes);
    });
  }

  return (
    <div className="movies-page container">
      <div className="movies-container">
        
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <h3>Filters</h3>
          
          <div className="filter-group">
            <h4>Languages</h4>
            <div className="filter-options">
              {languages.map(lang => (
                <button 
                  key={lang}
                  className={`filter-btn ${activeLang === lang ? 'active' : ''}`}
                  onClick={() => setActiveLang(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Genres</h4>
            <div className="filter-options">
              {genres.map(genre => (
                <button 
                  key={genre}
                  className={`filter-btn ${activeGenre === genre ? 'active' : ''}`}
                  onClick={() => setActiveGenre(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Format</h4>
            <div className="filter-options">
              {formats.map(format => (
                <button 
                  key={format}
                  className={`filter-btn ${activeFormat === format ? 'active' : ''}`}
                  onClick={() => setActiveFormat(format)}
                >
                  {format}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Movies List Area */}
        <div className="movies-list-area">
          <div className="movies-list-header">
            <h2>Movies In Cinemas</h2>
            <select 
              className="sort-select" 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popularity">Popularity</option>
              <option value="rating">Rating</option>
              <option value="releaseDate">Release Date</option>
            </select>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>Loading live movies...</div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
              No movies found matching your filters.
            </div>
          ) : (
            <div className="movie-grid">
              {filtered.map((movie) => (
                <motion.div 
                  key={movie.id} 
                  className="movie-card"
                  onClick={() => navigate(`/movie/${movie.id}`)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="movie-poster-container">
                    <img src={movie.image} alt={movie.title} />
                    <div className="movie-rating">
                      <Star size={16} fill="var(--accent-color)" color="var(--accent-color)" />
                      {movie.rating}/10 ({movie.votes} Votes)
                    </div>
                  </div>
                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie.genre}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
