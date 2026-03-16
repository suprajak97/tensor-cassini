import React from 'react';

const MovieCard = ({ movie, onClick, isWatchlisted, onToggleWatchlist }) => {
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <div 
      className="glass-panel animate-fade-in" 
      onClick={() => onClick(movie)}
      style={{ 
        overflow: 'hidden', 
        height: '100%', 
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        group: 'true' // Logical hint for child animations
      }}
    >
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onToggleWatchlist(movie);
        }}
        style={{
          position: 'absolute',
          top: '0.8rem',
          right: '0.8rem',
          zIndex: 5,
          background: 'rgba(0,0,0,0.6)',
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.4rem',
          color: isWatchlisted ? '#ff4b5c' : 'white',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.1)',
          transition: 'var(--transition-fast)'
        }}
        className="watchlist-btn"
      >
        {isWatchlisted ? '♥' : '♡'}
      </button>

      <div style={{ overflow: 'hidden', width: '100%', aspectRatio: '2/3' }}>
        {posterUrl ? (
          <img 
            src={posterUrl} 
            alt={movie.title} 
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              transition: 'var(--transition-smooth)'
            }}
            className="movie-poster"
          />
        ) : (
          <div style={{ 
            width: '100%', 
            height: '100%', 
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '1.5rem',
            textAlign: 'center',
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            fontWeight: '600'
          }}>
            {movie.title}
          </div>
        )}
      </div>

      <div style={{ padding: '1.2rem', background: 'rgba(0,0,0,0.2)' }}>
        <h3 style={{ 
          fontSize: '1.1rem', 
          fontWeight: '700',
          marginBottom: '0.5rem', 
          whiteSpace: 'nowrap', 
          overflow: 'hidden', 
          textOverflow: 'ellipsis' 
        }}>
          {movie.title}
        </h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <span style={{ fontWeight: '500' }}>{movie.release_date?.split('-')[0]}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <span style={{ color: '#fbbf24' }}>★</span>
            <span style={{ fontWeight: '700', color: 'white' }}>{movie.vote_average.toFixed(1)}</span>
          </div>
        </div>
      </div>

      <style>{`
        .glass-panel:hover .movie-poster {
          transform: scale(1.1);
        }
        .watchlist-btn:hover {
          transform: scale(1.1);
          background: rgba(0,0,0,0.8);
        }
      `}</style>
    </div>
  );
};

export default MovieCard;
