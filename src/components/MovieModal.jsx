import React, { useEffect, useState } from 'react';
import { getMovieVideos } from '../services/tmdb';

const MovieModal = ({ movie, onClose }) => {
  const [trailer, setTrailer] = useState(null);

  useEffect(() => {
    const fetchTrailer = async () => {
      const video = await getMovieVideos(movie.id);
      setTrailer(video);
    };
    fetchTrailer();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, [movie]);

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
        backdropFilter: 'blur(12px)',
        zIndex: 1000,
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
          maxWidth: '1000px',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
          background: 'var(--bg-secondary)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
      >
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.2rem',
            right: '1.2rem',
            fontSize: '1.2rem',
            zIndex: 10,
            background: 'rgba(0,0,0,0.5)',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.1)',
            transition: 'var(--transition-fast)'
          }}
          className="modal-close-btn"
        >
          ✕
        </button>

        <div style={{ position: 'relative', width: '100%', aspectRatio: trailer ? '16/9' : '21/9', minHeight: '300px' }}>
          {trailer ? (
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ border: 'none' }}
            ></iframe>
          ) : (
            <img 
              src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} 
              alt={movie.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '50%',
            background: 'linear-gradient(to top, var(--bg-secondary), transparent)'
          }}></div>
        </div>

        <div className="modal-content" style={{ padding: '2.5rem', marginTop: '-2rem', position: 'relative', zIndex: 1 }}>
          <div className="modal-grid-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem', gap: '2rem' }}>
            <div>
              <h2 className="modal-title" style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: '1.1', marginBottom: '0.8rem' }}>{movie.title}</h2>
              <div style={{ display: 'flex', gap: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
                <span>{movie.release_date}</span>
                <span>•</span>
                <span>{movie.original_language.toUpperCase()}</span>
              </div>
            </div>
            <div className="rating-box" style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ color: '#fbbf24', fontSize: '1.5rem', fontWeight: '800' }}>★ {movie.vote_average.toFixed(1)}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Rating</span>
            </div>
          </div>
          
          <p style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#cbd5e1', maxWidth: '800px' }}>
            {movie.overview}
          </p>
        </div>
      </div>
      <style>{`
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up { animation: scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .modal-close-btn:hover { background: rgba(0,0,0,0.8); transform: rotate(90deg); }
        
        @media (max-width: 768px) {
          .modal-content { padding: 1.5rem !important; }
          .modal-title { font-size: 1.8rem !important; }
          .modal-grid-header { flex-direction: column; align-items: flex-start !important; gap: 1rem; }
          .rating-box { text-align: left !important; align-items: flex-start !important; }
        }

        @media (max-width: 640px) {
          .glass-panel { max-height: 100vh; border-radius: 0; }
          .modal-title { font-size: 1.5rem !important; }
          .modal-content { padding: 1.2rem !important; }
        }
      `}</style>
    </div>
  );
};

export default MovieModal;
