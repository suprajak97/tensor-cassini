import React from 'react';
import MovieCard from './MovieCard';

const MovieGrid = ({ movies, onMovieClick, watchlist, onToggleWatchlist, onLoadMore, hasMore, loadingMore }) => {
  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', 
        gap: 'var(--container-padding)',
        marginBottom: '3rem'
      }}>
        {movies.map(movie => (
          <MovieCard 
            key={`${movie.id}-${Math.random()}`} // Better key for filtered lists
            movie={movie} 
            onClick={onMovieClick}
            isWatchlisted={watchlist.some(m => m.id === movie.id)}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>

      {hasMore && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button 
            className="glass-panel"
            onClick={onLoadMore}
            disabled={loadingMore}
            style={{
              padding: '1rem 3rem',
              fontWeight: '800',
              fontSize: '1rem',
              background: 'white',
              color: 'black',
              border: 'none',
              borderRadius: '12px',
              opacity: loadingMore ? 0.7 : 1,
              transition: 'var(--transition-smooth)',
              boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)',
              cursor: loadingMore ? 'not-allowed' : 'pointer'
            }}
            onMouseEnter={(e) => {
              if (!loadingMore) {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 0 40px rgba(59, 130, 246, 0.6)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loadingMore) {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(59, 130, 246, 0.4)';
              }
            }}
          >
            {loadingMore ? 'Fetching...' : 'Discover More'}
          </button>
        </div>
      )}
    </div>
  );
};

export default MovieGrid;
