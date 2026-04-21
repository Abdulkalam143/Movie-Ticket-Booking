import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BookingContext } from '../context/BookingContext';
import { Save, User, Mail, Phone } from 'lucide-react';
import './Profile.css';

export default function Profile() {
  const { user, logout, updateUser } = useContext(AuthContext);
  const { bookings } = useContext(BookingContext);
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('bookings');
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editMobile, setEditMobile] = useState(user?.mobile || '');
  const [editGender, setEditGender] = useState(user?.gender || '');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="profile-page container">
      <div className="profile-container">
        <div className="profile-sidebar">
          <div className="profile-user-info">
            <div className="profile-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3>{user.name}</h3>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>{user.email}</p>
          </div>
          <div className="profile-nav">
            <div className={`profile-nav-item ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}>My Bookings</div>
            <div className={`profile-nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>Account Settings</div>
            <div className="profile-nav-item" onClick={() => { logout(); navigate('/'); }}>
              Logout
            </div>
          </div>
        </div>

        <div className="profile-content">
          {activeTab === 'bookings' ? (
            <>
              <h2>Booking History</h2>
              
              {bookings.length === 0 ? (
                <p className="text-muted">You have no past bookings.</p>
              ) : (
                <div className="booking-history-list">
                  {[...bookings].reverse().map(booking => (
                    <div key={booking.id} className="booking-history-card">
                      <div className="booking-details">
                        <img src={booking.movie.image} alt={booking.movie.title} className="booking-poster" />
                        <div className="booking-meta">
                          <h3>{booking.movie.title}</h3>
                          <p>{booking.theatre.name}</p>
                          <p>{booking.show.date} | {booking.show.time}</p>
                          <p>Seats: {booking.selectedSeats.map(s => s.id).join(', ')}</p>
                        </div>
                      </div>
                      <div className="booking-status">
                        <span className="status-badge">Confirmed</span>
                        <p style={{ fontWeight: 600, marginTop: '0.5rem' }}>
                          ₹{(booking.totalPrice * 1.1).toFixed(2)}
                        </p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          ID: {booking.id}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="account-settings">
              <h2>Account Settings</h2>
              <div className="settings-card" style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px', marginTop: '1.5rem' }}>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  updateUser({ name: editName, email: editEmail, mobile: editMobile, gender: editGender });
                  setIsSaved(true);
                  setTimeout(() => setIsSaved(false), 3000);
                }}>
                  <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
                    <div style={{ position: 'relative' }}>
                      <User size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                      <input 
                        type="text" 
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email Address</label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                      <input 
                        type="email" 
                        value={editEmail}
                        onChange={e => setEditEmail(e.target.value)}
                        style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Mobile Number</label>
                    <div style={{ position: 'relative' }}>
                      <Phone size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                      <input 
                        type="tel" 
                        value={editMobile}
                        onChange={e => setEditMobile(e.target.value)}
                        style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                        placeholder="e.g. 9876543210"
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Gender</label>
                    <div style={{ position: 'relative' }}>
                      <select 
                        value={editGender}
                        onChange={e => setEditGender(e.target.value)}
                        style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Save size={18} />
                    {isSaved ? 'Saved Successfully!' : 'Save Changes'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
