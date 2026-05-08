'use client';

import { useState, useEffect, useMemo } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import Toast from '../components/Toast';
import { getMovies, getAllGenres } from '@/lib/movies';

const ALL = 'All';

export default function MoviesPage() {
  const [watchlist, setWatchlist] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [toast, setToast] = useState(null);
  const [activeGenre, setActiveGenre] = useState(ALL);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('rating');

  const allMovies = getMovies();
  const genres = [ALL, ...getAllGenres()];

  useEffect(() => {
    try {
      setWatchlist(JSON.parse(localStorage.getItem('watchlist') || '[]'));
    } catch {}
  }, []);

  const handleToggleWatchlist = (movie) => {
    setWatchlist((prev) => {
      const exists = prev.find((m) => m.id === movie.id);
      const updated = exists ? prev.filter((m) => m.id !== movie.id) : [...prev, movie];
      localStorage.setItem('watchlist', JSON.stringify(updated));
      setToast(
        exists
          ? { message: `Removed "${movie.title}"`, type: 'remove' }
          : { message: `Added "${movie.title}" to watchlist`, type: 'success' }
      );
      return updated;
    });
  };

  const isWatchlisted = (movie) => watchlist.some((m) => m.id === movie.id);

  const filtered = useMemo(() => {
    let list = allMovies;
    if (activeGenre !== ALL) list = list.filter((m) => m.genre.includes(activeGenre));
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (m) => m.title.toLowerCase().includes(q) || m.director.toLowerCase().includes(q)
      );
    }
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === 'year') list = [...list].sort((a, b) => b.year - a.year);
    else if (sort === 'title') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [activeGenre, search, sort, allMovies]);

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '100px', paddingBottom: '80px', minHeight: '100vh' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

          {/* Header */}
          <div className="animate-fade-in-up" style={{ marginBottom: '40px' }}>
            <div className="section-label">The Collection</div>
            <h1
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                fontWeight: 700,
                color: '#f0ede8',
                marginBottom: '8px',
                letterSpacing: '-0.02em',
              }}
            >
              Browse Films
            </h1>
            <p style={{ color: '#8a8f9a', fontSize: '0.95rem' }}>
              {filtered.length} film{filtered.length !== 1 ? 's' : ''} found
            </p>
          </div>

          {/* Controls */}
          <div
            className="animate-fade-in-up delay-100"
            style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '36px' }}
          >
            {/* Search */}
            <div style={{ position: 'relative', maxWidth: '420px' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#4a4f5a',
                  fontSize: '1rem',
                  pointerEvents: 'none',
                }}
              >
                🔍
              </span>
              <input
                type="text"
                placeholder="Search by title or director…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 42px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  color: '#f0ede8',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  fontFamily: 'DM Sans, sans-serif',
                }}
                onFocus={(e) => (e.target.style.borderColor = 'rgba(201,168,76,0.3)')}
                onBlur={(e) => (e.target.style.borderColor = 'var(--border-subtle)')}
              />
            </div>

            {/* Genre pills + sort */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {genres.map((g) => (
                  <button
                    key={g}
                    className={`genre-pill ${activeGenre === g ? 'active' : ''}`}
                    onClick={() => setActiveGenre(g)}
                  >
                    {g}
                  </button>
                ))}
              </div>

              {/* Sort */}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  color: '#8a8f9a',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                  outline: 'none',
                  cursor: 'pointer',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                <option value="rating">Sort: Rating</option>
                <option value="year">Sort: Year</option>
                <option value="title">Sort: Title</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '80px 0',
                color: '#4a4f5a',
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎬</div>
              <p style={{ fontSize: '1rem', color: '#8a8f9a' }}>No films match your search.</p>
            </div>
          ) : (
            <div
              className="animate-fade-in"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '20px',
              }}
            >
              {filtered.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onOpenModal={setSelectedMovie}
                  onToggleWatchlist={handleToggleWatchlist}
                  isWatchlisted={isWatchlisted(movie)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onToggleWatchlist={handleToggleWatchlist}
          isWatchlisted={isWatchlisted(selectedMovie)}
        />
      )}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
}