import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LocationContext } from '../context/LocationContext';
import { mockEvents } from '../services/mockData';
import { getNowPlaying, getTrending, getUpcoming } from '../services/tmdbApi';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { location } = useContext(LocationContext);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const [nowPlaying, setNowPlaying] = useState([]);
  const [trending, setTrending] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [nowPlayingData, trendingData, upcomingData] = await Promise.all([
          getNowPlaying(location.region),
          getTrending(location.region),
          getUpcoming(location.region)
        ]);
        setNowPlaying(nowPlayingData.slice(0, 10)); // First 10 for Hero & Now Playing
        setTrending(trendingData.slice(0, 10)); // Top 10
        setUpcoming(upcomingData.slice(0, 10)); // Top 10
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [location.region]);

  useEffect(() => {
    if (nowPlaying.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.min(5, nowPlaying.length)); // Top 5 in hero
    }, 5000);
    return () => clearInterval(timer);
  }, [nowPlaying]);

  if (loading) {
    return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading live movies...</div>;
  }

  if (nowPlaying.length === 0) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
        <h2>No Movies Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
          Please make sure your TMDB API Key is valid.
        </p>
      </div>
    );
  }

  const currentMovie = nowPlaying[currentSlide];
  const heroMovies = nowPlaying.slice(0, 5);

  return (
    <div className="home-container">
      {/* Hero Carousel */}
      <section className="hero-section container">
        <div className="carousel-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="carousel-slide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img src={currentMovie.backdrop || currentMovie.image} alt={currentMovie.title} style={{ objectFit: 'cover' }} />
              <div className="carousel-overlay">
                <div className="carousel-content">
                  <h1 className="heading-lg">{currentMovie.title}</h1>
                  <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                    <Star size={16} fill="currentColor" style={{ verticalAlign: 'middle', marginRight: '4px' }} /> {currentMovie.rating}/10 • {currentMovie.genre} • {currentMovie.language}
                  </p>
                  <button 
                    className="btn-primary" 
                    onClick={() => navigate(`/movie/${currentMovie.id}`)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <div className="carousel-controls">
            {heroMovies.map((_, index) => (
              <div 
                key={index} 
                className={`carousel-dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Now Playing Movies */}
      <section className="container">
        <div className="section-header">
          <h2 className="heading-md">Now In Cinemas</h2>
          <Link to="/movies">See All <ChevronRight size={16} style={{ verticalAlign: 'middle' }} /></Link>
        </div>
        
        <div className="movie-grid">
          {nowPlaying.map((movie) => (
            <motion.div 
              key={movie.id} 
              className="movie-card"
              onClick={() => navigate(`/movie/${movie.id}`)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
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
      </section>

      {/* Trending Movies */}
      <section className="container">
        <div className="section-header">
          <h2 className="heading-md">Trending Movies</h2>
          <Link to="/movies">See All <ChevronRight size={16} style={{ verticalAlign: 'middle' }} /></Link>
        </div>
        
        <div className="movie-grid">
          {trending.map((movie) => (
            <motion.div 
              key={movie.id} 
              className="movie-card"
              onClick={() => navigate(`/movie/${movie.id}`)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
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
      </section>

      {/* Upcoming Movies */}
      <section className="container">
        <div className="section-header">
          <h2 className="heading-md">Upcoming Movies</h2>
          <Link to="/movies">See All <ChevronRight size={16} style={{ verticalAlign: 'middle' }} /></Link>
        </div>
        
        <div className="movie-grid">
          {upcoming.map((movie) => (
            <motion.div 
              key={movie.id} 
              className="movie-card"
              onClick={() => navigate(`/movie/${movie.id}`)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="movie-poster-container">
                <img src={movie.image} alt={movie.title} />
                <div className="movie-rating" style={{ background: 'rgba(0,0,0,0.8)' }}>
                  Releasing on {movie.releaseDate}
                </div>
              </div>
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.genre}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Events */}
      <section className="container">
        <div className="section-header">
          <h2 className="heading-md">Popular Events</h2>
          <Link to="/">See All <ChevronRight size={16} style={{ verticalAlign: 'middle' }} /></Link>
        </div>
        <div className="movie-grid">
          {mockEvents.map((event) => (
            <motion.div key={event.id} className="movie-card" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <div className="movie-poster-container">
                <img src={event.image} alt={event.title} />
                <div className="movie-rating" style={{ background: 'rgba(0,0,0,0.8)' }}>
                  {event.category}
                </div>
              </div>
              <div className="movie-info">
                <h3>{event.title}</h3>
                <p>{event.location}</p>
                <p style={{marginTop: '0.25rem', fontWeight: 600, color: 'var(--accent-color)'}}>{event.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
