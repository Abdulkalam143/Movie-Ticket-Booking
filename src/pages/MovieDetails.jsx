import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, Calendar, Info } from 'lucide-react';
import { mockTheatres, mockShows } from '../services/mockData';
import { getMovieDetails } from '../services/tmdbApi';
import { BookingContext } from '../context/BookingContext';
import { LocationContext } from '../context/LocationContext';
import './MovieDetails.css';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateBooking } = useContext(BookingContext);
  const { location } = useContext(LocationContext);
  
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('2026-04-22'); // Mock date
  const [availableShows, setAvailableShows] = useState([]);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      const data = await getMovieDetails(id);
      setMovie(data);
      setLoading(false);
    };
    fetchMovie();
  }, [id]);

  useEffect(() => {
    if (movie) {
      // Additionally, we filter the shows by theaters that are in the user's selected city!
      let cityTheatres = mockTheatres.filter(t => t.location === location.city);
      
      // Dynamic fallback for Geolocation (e.g., user is in 'Pune', but we only have Mumbai mocks)
      if (cityTheatres.length === 0) {
        cityTheatres = [{
          id: `t-dynamic`,
          name: `Premium Cinemas, ${location.city}`,
          location: location.city,
          amenities: ["IMAX", "Recliner Seats", "Food & Beverage"]
        }];
      }

      const cityTheatreIds = cityTheatres.map(t => t.id);
      
      let showsForDate = mockShows
        .filter(s => s.date === selectedDate && cityTheatreIds.includes(s.theatreId))
        .map(s => ({...s, movieId: movie.id}));

      // If no mock shows match (because it's a dynamic city), we generate 3 random shows
      if (showsForDate.length === 0) {
        showsForDate = [
          { id: `dyn-s1`, movieId: movie.id, theatreId: cityTheatres[0].id, date: selectedDate, time: "11:00 AM", format: "2D", price: 250 },
          { id: `dyn-s2`, movieId: movie.id, theatreId: cityTheatres[0].id, date: selectedDate, time: "03:30 PM", format: "3D", price: 350 },
          { id: `dyn-s3`, movieId: movie.id, theatreId: cityTheatres[0].id, date: selectedDate, time: "08:15 PM", format: "IMAX", price: 450 }
        ];
      }
      
      // Group by theatre
      const grouped = showsForDate.reduce((acc, show) => {
        if (!acc[show.theatreId]) acc[show.theatreId] = [];
        acc[show.theatreId].push(show);
        return acc;
      }, {});

      setAvailableShows(Object.entries(grouped).map(([tId, shows]) => ({
        theatre: mockTheatres.find(t => t.id === tId) || cityTheatres.find(t => t.id === tId),
        shows
      })));
    }
  }, [movie, selectedDate, location.city]);

  if (loading || !movie) return <div className="container" style={{padding: '4rem 0', textAlign: 'center'}}>Loading movie details...</div>;

  const handleShowSelect = (theatre, show) => {
    updateBooking({ movie, theatre, show });
    navigate(`/book/${movie.id}/${show.id}`);
  };

  const dates = [
    { day: 'WED', date: '22', fullDate: '2026-04-22' },
    { day: 'THU', date: '23', fullDate: '2026-04-23' },
    { day: 'FRI', date: '24', fullDate: '2026-04-24' },
    { day: 'SAT', date: '25', fullDate: '2026-04-25' },
  ];

  return (
    <div className="movie-details-page">
      {/* Hero Section */}
      <section className="movie-hero">
        <img src={movie.image} alt={movie.title} className="movie-hero-bg" />
        <div className="movie-hero-gradient"></div>
        <div className="container movie-hero-content">
          <img src={movie.image} alt={movie.title} className="movie-hero-poster" />
          <div className="movie-hero-info">
            <h1>{movie.title}</h1>
            <div className="rating-box">
              <Star fill="var(--accent-color)" color="var(--accent-color)" />
              {movie.rating}/10 ({movie.votes} Votes)
            </div>
            <div className="movie-tags">
              <span className="tag">{movie.format}</span>
              <span className="tag">{movie.language}</span>
              <span className="tag" style={{display: 'flex', alignItems: 'center', gap: '0.2rem'}}><Clock size={14}/> {movie.duration}</span>
              <span className="tag">{movie.genre}</span>
            </div>
            <p style={{ maxWidth: '600px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {movie.about}
            </p>
            {movie.trailerUrl && (
              <button 
                className="btn-secondary" 
                style={{ width: 'fit-content', marginTop: '1rem' }}
                onClick={() => setShowTrailer(true)}
              >
                Watch Trailer
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Cast & Crew Section */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>Cast & Crew</h2>
        <div style={{ display: 'flex', gap: '2rem', overflowX: 'auto', paddingBottom: '1rem', scrollbarWidth: 'none' }}>
          {movie.cast?.map((actor, i) => (
            <div key={i} style={{ textAlign: 'center', minWidth: '100px' }}>
              <img src={actor.image} alt={actor.name} style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '0.5rem' }} />
              <p style={{ fontWeight: 500, fontSize: '0.9rem' }}>{actor.name}</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{actor.role}</p>
            </div>
          ))}
          {movie.crew?.map((member, i) => (
            <div key={`crew-${i}`} style={{ textAlign: 'center', minWidth: '100px' }}>
              <img src={member.image} alt={member.name} style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '0.5rem' }} />
              <p style={{ fontWeight: 500, fontSize: '0.9rem' }}>{member.name}</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Theatre Selection */}
      <section className="container theatre-section">
        <div className="date-selector">
          {dates.map((d, i) => (
            <div 
              key={i} 
              className={`date-card ${selectedDate === d.fullDate ? 'active' : ''}`}
              onClick={() => setSelectedDate(d.fullDate)}
            >
              <span className="day">{d.day}</span>
              <span className="date">{d.date}</span>
            </div>
          ))}
        </div>

        <div className="theatre-list">
          {availableShows.length === 0 ? (
            <p>No shows available for the selected date.</p>
          ) : (
            availableShows.map((group, index) => (
              <div key={index} className="theatre-card">
                <div className="theatre-info">
                  <h3>{group.theatre.name}</h3>
                  <p><Info size={14} /> {group.theatre.amenities.join(', ')}</p>
                </div>
                <div className="show-timings">
                  {group.shows.map(show => (
                    <button 
                      key={show.id} 
                      className="show-time-btn"
                      onClick={() => handleShowSelect(group.theatre, show)}
                    >
                      {show.time}
                      <span>{show.format}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Trailer Modal */}
      {showTrailer && (
        <div className="modal-overlay" onClick={() => setShowTrailer(false)} style={{ zIndex: 3000 }}>
          <div className="trailer-modal" onClick={e => e.stopPropagation()} style={{ width: '80%', maxWidth: '900px', background: 'black', padding: '1rem', borderRadius: '12px', position: 'relative' }}>
            <button 
              onClick={() => setShowTrailer(false)}
              style={{ position: 'absolute', top: '-40px', right: '0', color: 'white', background: 'transparent', fontSize: '1.5rem' }}
            >
              ✕
            </button>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                src={movie.trailerUrl} 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
