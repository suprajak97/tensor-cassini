import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const AuthModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login, signup } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const res = login(email, password);
      if (res.success) onClose();
      else setError(res.message);
    } else {
      if (!name) return setError('Name is required');
      if (password.length < 6) return setError('Password must be at least 6 characters');
      const res = signup(name, email, password);
      if (res.success) onClose();
      else setError(res.message);
    }
  };

  return (
    <div 
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(16px)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <div 
        onClick={e => e.stopPropagation()}
        className="glass-panel animate-scale-up"
        style={{
          width: '100%',
          maxWidth: '440px',
          padding: '3rem',
          textAlign: 'center',
          background: 'var(--bg-secondary)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
      >
        <h2 style={{ 
          marginBottom: '0.5rem', 
          fontSize: '2rem', 
          fontWeight: '800',
          letterSpacing: '-0.02em',
          color: 'white'
        }}>
          {isLogin ? 'Welcome Back' : 'Join Cassini'}
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '0.95rem' }}>
          {isLogin ? 'Enter your details to continue' : 'Start your cinematic journey today'}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="auth-input"
              style={{
                padding: '1rem 1.2rem',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                color: 'white',
                outline: 'none',
                fontSize: '0.95rem',
                transition: 'var(--transition-smooth)'
              }}
            />
          )}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="auth-input"
            style={{
              padding: '1rem 1.2rem',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              color: 'white',
              outline: 'none',
              fontSize: '0.95rem',
              transition: 'var(--transition-smooth)'
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="auth-input"
            style={{
              padding: '1rem 1.2rem',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              color: 'white',
              outline: 'none',
              fontSize: '0.95rem',
              transition: 'var(--transition-smooth)'
            }}
          />
          
          {error && (
            <div style={{ 
              padding: '0.8rem', 
              background: 'rgba(239, 68, 68, 0.1)', 
              border: '1px solid rgba(239, 68, 68, 0.2)', 
              borderRadius: '8px',
              color: '#f87171',
              fontSize: '0.85rem',
              fontWeight: '500'
            }}>
              {error}
            </div>
          )}

          <button 
            type="submit"
            style={{
              marginTop: '1rem',
              padding: '1rem',
              background: 'var(--accent-color)',
              color: 'white',
              borderRadius: '12px',
              fontWeight: '700',
              fontSize: '1rem',
              transition: 'var(--transition-fast)',
              boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p style={{ marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          {isLogin ? "New to Cassini? " : "Already have an account? "}
          <span 
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            style={{ color: 'white', cursor: 'pointer', fontWeight: '700', textDecoration: 'underline' }}
          >
            {isLogin ? 'Sign Up Free' : 'Sign In'}
          </span>
        </p>
      </div>
      <style>{`
        .auth-input:focus {
          border-color: var(--accent-color) !important;
          background: rgba(255,255,255,0.07) !important;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.1);
        }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up { animation: scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
};

export default AuthModal;
