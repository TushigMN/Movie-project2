'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from './components/Navbar';
import MovieCard from './components/MovieCard';
import MovieModal from './components/MovieModal';
import Toast from './components/Toast';
import { getStats, getTrendingMovies } from '@/lib/movies';

export default function HomePage() {
  const [watchlist, setWatchlist] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [toast, setToast] = useState(null);
  const [mounted, setMounted] = useState(false);

  const stats = getStats();
  const trending = getTrendingMovies();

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

  const statItems = [
    { value: stats.totalFilms, label: 'Total Films' },
    { value: mounted ? watchlist.length : 0, label: 'Watchlisted' },
    { value: stats.topRating, label: 'Top Rating' },
    { value: stats.genres, label: 'Genres' },
  ];

  return (
    <>
      <Navbar />

      <main>
        {/* ── Hero ── */}
        <section
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '130px 24px 90px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background glows */}
          <div style={{
            position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)',
            width: '800px', height: '500px',
            background: 'radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', top: '40%', left: '15%',
            width: '350px', height: '350px',
            background: 'radial-gradient(ellipse, rgba(78,205,196,0.04) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', top: '30%', right: '10%',
            width: '250px', height: '250px',
            background: 'radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/* Trending pill */}
          <div
            className="animate-fade-in-up"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '6px 16px 6px 12px',
              borderRadius: '100px',
              border: '1px solid rgba(201,168,76,0.2)',
              background: 'rgba(201,168,76,0.05)',
              marginBottom: '32px',
            }}
          >
            <span className="glow-dot" />
            <span style={{ color: '#c9a84c', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Now Trending
            </span>
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-in-up delay-100 font-display"
            style={{
              fontSize: 'clamp(2.8rem, 7.5vw, 5.2rem)',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              marginBottom: '26px',
              maxWidth: '750px',
              color: '#f0ede8',
            }}
          >
            Discover Your{' '}
            <em
              style={{
                background: 'linear-gradient(135deg, #c9a84c 30%, #e8c97a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontStyle: 'italic',
              }}
            >
              Next Favorite
            </em>{' '}
            Film
          </h1>

          {/* Subtitle */}
          <p
            className="animate-fade-in-up delay-200"
            style={{
              color: '#8a8f9a',
              fontSize: '1.1rem',
              lineHeight: 1.75,
              maxWidth: '480px',
              marginBottom: '40px',
              fontWeight: 300,
            }}
          >
            Handpicked movies, honest ratings, and a watchlist that keeps up with you.
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-in-up delay-300"
            style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '80px' }}
          >
            <Link href="/movies" className="btn-gold" style={{ padding: '13px 30px', fontSize: '0.9rem' }}>
              Browse Films →
            </Link>
            <Link href="/watchlist" className="btn-ghost" style={{ padding: '13px 30px', fontSize: '0.9rem' }}>
              My Watchlist
            </Link>
          </div>

          {/* Stats */}
          <div
            className="animate-fade-in-up delay-400"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '12px',
              width: '100%',
              maxWidth: '640px',
            }}
          >
            {statItems.map(({ value, label }) => (
              <div key={label} className="stat-card" style={{ textAlign: 'center' }}>
                <div
                  className="font-display"
                  style={{ fontSize: '2rem', fontWeight: 700, color: '#f0ede8', lineHeight: 1, marginBottom: '6px' }}
                >
                  {value}
                </div>
                <div style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a4f5a' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Trending Now ───────────────────────────── */}
        <section style={{ padding: '0 24px 100px', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div className="section-label">Hot right now</div>
              <h2
                className="font-display"
                style={{ fontSize: '2rem', fontWeight: 700, color: '#f0ede8', letterSpacing: '-0.02em' }}
              >
                Trending Now
              </h2>
            </div>
            <Link href="/movies" className="btn-ghost" style={{ padding: '8px 20px', fontSize: '0.8rem' }}>
              View All →
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
              gap: '18px',
            }}
          >
            {trending.map((movie, i) => (
              <div
                key={movie.id}
                className={`animate-fade-in-up delay-${Math.min((i % 5 + 1) * 100, 500)}`}
              >
                <MovieCard
                  movie={movie}
                  onOpenModal={setSelectedMovie}
                  onToggleWatchlist={handleToggleWatchlist}
                  isWatchlisted={isWatchlisted(movie)}
                />
              </div>
            ))}
          </div>
        </section>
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