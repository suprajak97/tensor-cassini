import React from 'react';

const SearchBar = ({ onSearch }) => {
  return (
    <div className="container animate-fade-in" style={{ marginBottom: '2.5rem' }}>
      <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
        <span style={{
          position: 'absolute',
          left: '1.2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '1.2rem',
          opacity: 0.5
        }}>
          🔍
        </span>
        <input
          type="text"
          placeholder="Search for movies..."
          onChange={(e) => onSearch(e.target.value)}
          className="glass-panel"
          style={{
            width: '100%',
            padding: '1.2rem 1.5rem 1.2rem 3.5rem',
            fontSize: '1.1rem',
            outline: 'none',
            color: 'white',
            background: 'rgba(255, 255, 255, 0.03)',
            transition: 'var(--transition-smooth)'
          }}
          onFocus={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.07)';
            e.target.style.boxShadow = '0 0 25px rgba(59, 130, 246, 0.15)';
          }}
          onBlur={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.03)';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>
    </div>
  );
};

export default SearchBar;
