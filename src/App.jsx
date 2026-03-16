import React, { useState, useEffect, useCallback } from 'react'
import './index.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import MovieGrid from './components/MovieGrid'
import Loader from './components/Loader'
import MovieModal from './components/MovieModal'
import GenreFilter from './components/GenreFilter'
import AuthModal from './components/AuthModal'
import { AuthProvider, useAuth } from './context/AuthContext'
import { getPopularMovies, searchMovies, getTrendingMovies } from './services/tmdb'

function AppContent() {
  const { user, updateWatchlist } = useAuth();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('popular');
  const [page, setPage] = useState(1);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showAuth, setShowAuth] = useState(false);

  const toggleWatchlist = (movie) => {
    if (!user) {
      setShowAuth(true);
      return;
    }
    updateWatchlist(movie);
  };

  const fetchMovies = useCallback(async (isLoadMore = false) => {
    if (isLoadMore) setLoadingMore(true);
    else setLoading(true);
    
    setError(null);
    try {
      let results = [];
      const currentPage = isLoadMore ? page + 1 : 1;

      if (activeTab === 'watchlist') {
        results = user?.watchlist || [];
      } else if (query) {
        results = await searchMovies(query, currentPage);
      } else if (activeTab === 'trending') {
        results = await getTrendingMovies(currentPage);
      } else {
        results = await getPopularMovies(currentPage);
      }

      if (selectedGenre) {
        results = results.filter(m => m.genre_ids?.includes(selectedGenre));
      }

      setMovies(prev => isLoadMore ? [...prev, ...results] : results);
      if (isLoadMore) setPage(currentPage);
      else setPage(1);
    } catch (err) {
      console.error('Error fetching movies:', err);
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [query, activeTab, selectedGenre, user, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMovies();
    }, 500);
    return () => clearTimeout(timer);
  }, [query, activeTab, selectedGenre, user?.watchlist]);

  return (
    <div className="app-container">
      <Header 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onOpenAuth={() => setShowAuth(true)}
      />
      
      {activeTab !== 'watchlist' && (
        <>
          <SearchBar onSearch={setQuery} />
          <GenreFilter selectedGenre={selectedGenre} onGenreSelect={setSelectedGenre} />
        </>
      )}
      
      {error ? (
        <div className="container glass-panel" style={{ padding: '2rem', textAlign: 'center', color: '#ffbaba' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>⚠️ {error}</p>
        </div>
      ) : loading ? (
        <Loader />
      ) : (
        <MovieGrid 
          movies={movies} 
          onMovieClick={setSelectedMovie}
          watchlist={user?.watchlist || []}
          onToggleWatchlist={toggleWatchlist}
          onLoadMore={() => fetchMovies(true)}
          hasMore={movies.length > 0 && activeTab !== 'watchlist'}
          loadingMore={loadingMore}
        />
      )}

      {selectedMovie && (
        <MovieModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}

      {showAuth && (
        <AuthModal onClose={() => setShowAuth(false)} />
      )}

      {!loading && !error && movies.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          {activeTab === 'watchlist' ? 'Your watchlist is empty.' : 'No movies found.'}
        </div>
      )}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
