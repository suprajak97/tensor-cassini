import React, { useEffect, useState } from 'react';
import { getGenres } from '../services/tmdb';

const GenreFilter = ({ selectedGenre, onGenreSelect }) => {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchGenres = async () => {
      const data = await getGenres();
      setGenres([{ id: '', name: 'All Categories' }, ...data]);
    };
    fetchGenres();
  }, []);

  return (
    <div className="container animate-fade-in" style={{ marginBottom: '2rem' }}>
      <div 
        className="genre-container"
        style={{ 
          overflowX: 'auto', 
          display: 'flex', 
          gap: '0.8rem', 
          padding: '0.5rem 0',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        {genres.map(genre => {
          const isActive = selectedGenre === genre.id;
          return (
            <button
              key={genre.id}
              onClick={() => onGenreSelect(genre.id)}
              className="glass-panel"
              style={{
                padding: '0.7rem 1.5rem',
                whiteSpace: 'nowrap',
                fontSize: '0.85rem',
                background: isActive ? 'white' : 'rgba(255,255,255,0.03)',
                borderColor: isActive ? 'white' : 'var(--glass-border)',
                color: isActive ? 'black' : 'var(--text-secondary)',
                transition: 'var(--transition-smooth)',
                fontWeight: isActive ? '700' : '500',
                borderRadius: '12px'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                  e.currentTarget.style.color = 'white';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = 'var(--glass-border)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              {genre.name}
            </button>
          );
        })}
      </div>
      <style>{`
        .genre-container::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default GenreFilter;
