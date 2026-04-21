import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, Phone, KeyRound } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import './AuthModal.css';

export default function AuthModal({ onClose }) {
  const { login } = useContext(AuthContext);
  const [authMode, setAuthMode] = useState('mobile'); // 'email' or 'mobile'
  const [step, setStep] = useState('input'); // 'input' or 'otp'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (authMode === 'email') {
      if (!email || !password) {
        setError('Please fill in all fields');
        return;
      }
      login({ name: email.split('@')[0], email });
      onClose();
    } else {
      if (step === 'input') {
        if (!mobile || mobile.length < 10) {
          setError('Please enter a valid 10-digit mobile number');
          return;
        }
        setError('');
        setStep('otp');
      } else {
        if (!otp || otp.length < 4) {
          setError('Please enter the 4-digit OTP');
          return;
        }
        login({ name: mobile, email: `${mobile}@phone.user`, mobile: mobile });
        onClose();
      }
    }
  };

  const handleSocialLogin = (provider) => {
    login({ name: `${provider} User`, email: `user@${provider.toLowerCase()}.com` });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div 
        className="auth-modal"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
      >
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="auth-header" style={{ marginBottom: step === 'otp' ? '1rem' : '0' }}>
          <h2>{step === 'otp' ? 'Verify OTP' : 'Get Started'}</h2>
          <p className="text-muted">
            {step === 'otp' ? `We sent a code to +91 ${mobile}` : 'Login or Sign up to continue'}
          </p>
        </div>

        {step === 'input' && (
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
            <div 
              onClick={() => { setAuthMode('mobile'); setError(''); }}
              style={{ flex: 1, textAlign: 'center', padding: '0.5rem', cursor: 'pointer', borderBottom: authMode === 'mobile' ? '2px solid var(--accent-color)' : 'none', fontWeight: authMode === 'mobile' ? 600 : 400 }}
            >
              Mobile
            </div>
            <div 
              onClick={() => { setAuthMode('email'); setError(''); }}
              style={{ flex: 1, textAlign: 'center', padding: '0.5rem', cursor: 'pointer', borderBottom: authMode === 'email' ? '2px solid var(--accent-color)' : 'none', fontWeight: authMode === 'email' ? 600 : 400 }}
            >
              Email
            </div>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div style={{ color: 'var(--accent-color)', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}
          
          {authMode === 'email' && step === 'input' && (
            <>
              <div className="form-group">
                <label>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    style={{ paddingLeft: '2.5rem' }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input 
                    type="password" 
                    placeholder="Enter your password" 
                    style={{ paddingLeft: '2.5rem' }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {authMode === 'mobile' && step === 'input' && (
            <div className="form-group">
              <label>Mobile Number</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)', fontWeight: 500 }}>+91</span>
                <input 
                  type="tel" 
                  placeholder="Enter mobile number" 
                  style={{ paddingLeft: '3rem' }}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                />
              </div>
            </div>
          )}

          {step === 'otp' && (
            <div className="form-group">
              <label>Enter 4-digit OTP</label>
              <div style={{ position: 'relative' }}>
                <KeyRound size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input 
                  type="text" 
                  placeholder="1 2 3 4" 
                  style={{ paddingLeft: '2.5rem', letterSpacing: '0.5rem', textAlign: 'center', fontSize: '1.2rem' }}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                />
              </div>
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
            {step === 'otp' ? 'Verify & Login' : 'Continue'}
          </button>
        </form>

        {step === 'input' && (
          <>
            <div className="divider">OR</div>

        <div className="social-btns">
          <button className="btn-social" onClick={() => handleSocialLogin('Google')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.78 15.72 17.56V20.31H19.28C21.36 18.39 22.56 15.58 22.56 12.25Z" fill="#4285F4"/>
              <path d="M12 23C14.97 23 17.46 22.02 19.28 20.31L15.72 17.56C14.73 18.23 13.48 18.63 12 18.63C9.14 18.63 6.71 16.7 5.84 14.11H2.17V16.96C3.98 20.55 7.69 23 12 23Z" fill="#34A853"/>
              <path d="M5.84 14.11C5.62 13.45 5.49 12.74 5.49 12C5.49 11.26 5.62 10.55 5.84 9.89V7.04H2.17C1.43 8.52 1 10.21 1 12C1 13.79 1.43 15.48 2.17 16.96L5.84 14.11Z" fill="#FBBC05"/>
              <path d="M12 5.38C13.62 5.38 15.06 5.94 16.2 7.02L19.36 3.86C17.46 2.08 14.97 1 12 1C7.69 1 3.98 3.45 2.17 7.04L5.84 9.89C6.71 7.3 9.14 5.38 12 5.38Z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
            <button className="btn-social" onClick={() => handleSocialLogin('Facebook')}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.07C24 5.41 18.63 0 12 0C5.37 0 0 5.41 0 12.07C0 18.1 4.39 23.11 10.13 24V15.56H7.08V12.07H10.13V9.43C10.13 6.4 11.93 4.74 14.65 4.74C15.97 4.74 17.35 4.97 17.35 4.97V7.95H15.83C14.33 7.95 13.88 8.89 13.88 9.85V12.07H17.2L16.67 15.56H13.88V24C19.61 23.11 24 18.1 24 12.07Z" fill="#1877F2"/>
              </svg>
              Continue with Facebook
            </button>
          </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
