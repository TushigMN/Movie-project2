'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import Toast from '../components/Toast';

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [toast, setToast] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      setWatchlist(JSON.parse(localStorage.getItem('watchlist') || '[]'));
    } catch {}
    setMounted(true);
  }, []);

  const handleToggleWatchlist = (movie) => {
    setWatchlist((prev) => {
      const exists = prev.find((m) => m.id === movie.id);
      const updated = exists ? prev.filter((m) => m.id !== movie.id) : [...prev, movie];
      localStorage.setItem('watchlist', JSON.stringify(updated));
      setToast(
        exists
          ? { message: `Removed "${movie.title}" from watchlist`, type: 'remove' }
          : { message: `Added "${movie.title}" to watchlist`, type: 'success' }
      );
      return updated;
    });
  };

  const isWatchlisted = (movie) => watchlist.some((m) => m.id === movie.id);

  const groupByGenre = () => {
    const grouped = {};
    watchlist.forEach((movie) => {
      if (movie.genre && Array.isArray(movie.genre)) {
        movie.genre.forEach((g) => {
          const genre = g.trim();
          if (!grouped[genre]) grouped[genre] = [];
          grouped[genre].push(movie);
        });
      }
    });
    return Object.entries(grouped).sort((a, b) => a[0].localeCompare(b[0]));
  };

  const genreGroups = groupByGenre();
  const avgRating = watchlist.length > 0
    ? (watchlist.reduce((sum, m) => sum + m.rating, 0) / watchlist.length).toFixed(1)
    : 0;

  const stats = [
    { value: mounted ? watchlist.length : 0, label: 'Total Watchlisted' },
    { value: avgRating, label: 'Avg Rating' },
    { value: genreGroups.length, label: 'Genres' },
  ];

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100vh', paddingBottom: '80px' }}>
        {/* Header Section */}
        <section style={{ padding: '130px 24px 60px', maxWidth: '1200px', margin: '0 auto' }}>
          <div className="animate-fade-in-up" style={{ marginBottom: '40px' }}>
            <div className="section-label">Your Collection</div>
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.2rem, 6vw, 3.5rem)',
                fontWeight: 700,
                color: '#f0ede8',
                marginBottom: '12px',
                letterSpacing: '-0.025em',
              }}
            >
              My Watchlist
            </h1>
            <p style={{ color: '#8a8f9a', fontSize: '0.95rem' }}>
              {mounted ? `${watchlist.length} movie${watchlist.length !== 1 ? 's' : ''} saved` : 'Loading...'}
            </p>
          </div>

          {/* Stats */}
          {watchlist.length > 0 && (
            <div
              className="animate-fade-in-up delay-100"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '12px',
                maxWidth: '450px',
              }}
            >
              {stats.map(({ value, label }) => (
                <div key={label} className="stat-card" style={{ textAlign: 'center' }}>
                  <div
                    className="font-display"
                    style={{ fontSize: '1.8rem', fontWeight: 700, color: '#f0ede8', lineHeight: 1, marginBottom: '6px' }}
                  >
                    {value}
                  </div>
                  <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a4f5a' }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Main Content */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          {watchlist.length === 0 ? (
            <div
              className="animate-fade-in"
              style={{
                textAlign: 'center',
                padding: '80px 24px',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🎬</div>
              <h3 style={{ fontSize: '1.3rem', color: '#f0ede8', marginBottom: '8px' }}>No movies yet</h3>
              <p style={{ color: '#8a8f9a', fontSize: '0.95rem', marginBottom: '28px', maxWidth: '400px', margin: '0 auto 28px' }}>
                Start building your watchlist by browsing our collection of handpicked films.
              </p>
              <Link href="/movies" className="btn-gold" style={{ padding: '12px 28px', fontSize: '0.9rem' }}>
                Browse Films →
              </Link>
            </div>
          ) : (
            <>
              {genreGroups.map(([genre, movies], idx) => (
                <section
                  key={genre}
                  className={`animate-fade-in-up delay-${Math.min((idx + 1) * 100, 500)}`}
                  style={{ marginBottom: '64px' }}
                >
                  <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <h2
                      className="font-display"
                      style={{
                        fontSize: '1.6rem',
                        fontWeight: 700,
                        color: '#f0ede8',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {genre}
                    </h2>
                    <span style={{ fontSize: '0.85rem', color: '#8a8f9a', fontWeight: 500 }}>
                      {movies.length}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                      gap: '18px',
                    }}
                  >
                    {movies.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        onOpenModal={setSelectedMovie}
                        onToggleWatchlist={handleToggleWatchlist}
                        isWatchlisted={isWatchlisted(movie)}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </>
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