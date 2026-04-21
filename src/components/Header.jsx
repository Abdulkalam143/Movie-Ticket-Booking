import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Moon, Sun, User, ChevronDown } from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import { LocationContext } from '../context/LocationContext';
import AuthModal from './AuthModal';
import useDebounce from '../hooks/useDebounce';
import { mockMovies } from '../services/mockData';
import './Header.css';

export default function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const { location, setLocation, detectLocation, isDetecting } = useContext(LocationContext);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const cities = [
    { city: 'Mumbai', region: 'IN' },
    { city: 'Delhi', region: 'IN' },
    { city: 'Bangalore', region: 'IN' },
    { city: 'New York', region: 'US' },
    { city: 'London', region: 'GB' }
  ];

  const handleLocationChange = (cityObj) => {
    setLocation(cityObj);
    setIsLocationDropdownOpen(false);
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    const fetchSearch = async () => {
      if (debouncedSearch.trim()) {
        const { searchMovies } = await import('../services/tmdbApi');
        const results = await searchMovies(debouncedSearch);
        setSuggestions(results.slice(0, 5)); // Keep max 5 suggestions
        setShowSuggestions(true);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };
    fetchSearch();
  }, [debouncedSearch]);

  const handleSuggestionClick = (movieId) => {
    navigate(`/movie/${movieId}`);
    setShowSuggestions(false);
    setSearchQuery('');
  };

  return (
    <>
      <header className="header">
        <div className="container header-container">
          <div className="header-left">
            <Link to="/" className="logo">
              <div style={{ background: 'var(--accent-color)', color: 'white', padding: '4px 8px', borderRadius: '4px' }}>C</div>
              CinePass
            </Link>
            
            <div className="search-bar" style={{ position: 'relative' }}>
              <Search size={18} className="text-muted" />
              <input 
                type="text" 
                placeholder="Search for Movies, Events, Plays..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => { if (suggestions.length > 0) setShowSuggestions(true); }}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              />
              
              {showSuggestions && suggestions.length > 0 && (
                <div className="search-suggestions">
                  {suggestions.map(s => (
                    <div 
                      key={s.id} 
                      className="suggestion-item"
                      onClick={() => handleSuggestionClick(s.id)}
                    >
                      <img src={s.image} alt={s.title} />
                      <div>
                        <div style={{ fontWeight: 500 }}>{s.title}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{s.language}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="header-right">
            <div className="location-selector" onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}>
              <MapPin size={18} />
              <span>{location.city}</span>
              <ChevronDown size={16} />
              
              {isLocationDropdownOpen && (
                <div className="location-dropdown" style={{
                  position: 'absolute', top: '100%', right: 0, background: 'var(--bg-secondary)', 
                  border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.5rem', 
                  zIndex: 100, minWidth: '180px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', marginTop: '0.5rem'
                }}>
                  <div 
                    onClick={(e) => { e.stopPropagation(); detectLocation(); setIsLocationDropdownOpen(false); }}
                    style={{ 
                      padding: '0.5rem 1rem', cursor: 'pointer', borderRadius: '4px', 
                      color: 'var(--accent-color)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem',
                      borderBottom: '1px solid var(--border-color)', marginBottom: '0.5rem', paddingBottom: '0.5rem'
                    }}
                  >
                    <MapPin size={16} /> {isDetecting ? 'Detecting...' : 'Detect my location'}
                  </div>
                  {cities.map((c, i) => (
                    <div 
                      key={i} 
                      onClick={(e) => { e.stopPropagation(); handleLocationChange(c); }}
                      style={{ padding: '0.5rem 1rem', cursor: 'pointer', borderRadius: '4px', background: location.city === c.city ? 'var(--hover-bg)' : 'transparent' }}
                      onMouseEnter={(e) => e.target.style.background = 'var(--hover-bg)'}
                      onMouseLeave={(e) => e.target.style.background = location.city === c.city ? 'var(--hover-bg)' : 'transparent'}
                    >
                      {c.city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <div className="user-menu" onClick={() => navigate('/profile')}>
                <User size={20} />
                <span>Hi, {user.name}</span>
              </div>
            ) : (
              <button className="btn-primary" onClick={() => setIsAuthModalOpen(true)}>
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>
      
      <nav className="sub-header" style={{ borderBottom: '1px solid var(--border-color)', background: 'var(--bg-secondary)', padding: '0.6rem 0', fontSize: '0.9rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="sub-header-left" style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/movies" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Movies</Link>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Stream</Link>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Events</Link>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Plays</Link>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Sports</Link>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Activities</Link>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>TATA IPL 2026</Link>
          </div>
          <div className="sub-header-right" style={{ display: 'flex', gap: '1.5rem', fontSize: '0.8rem' }}>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>ListYourShow</Link>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Corporates</Link>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Offers</Link>
            <Link to="#" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Gift Cards</Link>
          </div>
        </div>
      </nav>

      {isAuthModalOpen && <AuthModal onClose={() => setIsAuthModalOpen(false)} />}
    </>
  );
}
