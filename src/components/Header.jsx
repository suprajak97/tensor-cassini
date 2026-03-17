import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header = ({ activeTab, onTabChange, onOpenAuth }) => {
  const { user, logout } = useAuth();
  const tabs = ['popular', 'trending', 'watchlist'];
  
  return (
    <header className="glass-panel" style={{ 
      padding: '0.8rem 2rem', 
      marginBottom: '2rem', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      position: 'sticky',
      top: '1rem',
      zIndex: 100,
      margin: '1rem auto',
      width: 'calc(100% - 2rem)',
      maxWidth: '1200px'
    }}>
      <h1 
        className="logo"
        style={{ 
          fontSize: '1.4rem', 
          fontWeight: '800', 
          letterSpacing: '-0.04em', 
          background: 'linear-gradient(135deg, #fff 0%, #a5b4fc 100%)', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
          cursor: 'pointer',
          transition: 'var(--transition-fast)'
        }}
        onClick={() => onTabChange('popular')}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        TENSOR CASSINI
      </h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <nav style={{ display: 'flex', gap: '0.5rem' }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              style={{
                textTransform: 'capitalize',
                fontSize: '0.9rem',
                padding: '0.5rem 1rem',
                borderRadius: '10px',
                fontWeight: activeTab === tab ? '600' : '500',
                color: activeTab === tab ? 'white' : 'var(--text-secondary)',
                background: activeTab === tab ? 'rgba(255,255,255,0.1)' : 'transparent',
                transition: 'var(--transition-fast)',
                border: activeTab === tab ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab) e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab) e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              {tab}
            </button>
          ))}
        </nav>

        {user ? (
          <div className="auth-section" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '1px solid var(--glass-border)', paddingLeft: '1.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'white' }}>{user.name}</span>
            <button 
              onClick={logout}
              style={{ 
                padding: '0.4rem 1.2rem', 
                fontSize: '0.85rem', 
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)', 
                borderRadius: '8px',
                fontWeight: '700',
                color: 'white',
                transition: 'var(--transition-fast)',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="auth-section" style={{ display: 'flex', borderLeft: '1px solid var(--glass-border)', paddingLeft: '1.5rem' }}>
            <button 
              onClick={onOpenAuth}
              style={{
                padding: '0.5rem 1.2rem',
                background: 'white',
                color: 'black',
                borderRadius: '10px',
                fontWeight: '700',
                fontSize: '0.9rem',
                boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              Sign In
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          header {
            padding: 0.6rem 1.2rem !important;
            margin: 0.5rem auto !important;
            width: calc(100% - 1.5rem) !important;
          }
          .logo {
            font-size: 1.2rem !important;
          }
        }

        @media (max-width: 640px) {
          header {
            flex-direction: column;
            gap: 1rem;
            padding: 1.2rem !important;
          }
          nav {
            width: 100%;
            justify-content: center;
            gap: 0.2rem !important;
          }
          nav button {
            padding: 0.4rem 0.6rem !important;
            font-size: 0.8rem !important;
          }
          .auth-section {
            width: 100%;
            justify-content: center;
            border-left: none !important;
            padding-left: 0 !important;
            border-top: 1px solid var(--glass-border);
            padding-top: 0.8rem;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
