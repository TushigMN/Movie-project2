'use client';

import { useEffect } from 'react';

export default function MovieModal({ movie, onClose, onToggleWatchlist, isWatchlisted }) {
  // Lock scroll and handle Escape key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!movie) return null;

  const genres = Array.isArray(movie.genre) ? movie.genre : [movie.genre];

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        style={{
          background: '#0d1117',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '20px',
          width: '100%',
          maxWidth: '660px',
          maxHeight: '90vh',
          overflowY: 'auto',
          animation: 'scaleIn 0.3s cubic-bezier(0.16,1,0.3,1)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.8)',
          position: 'relative',
        }}
      >
        {/* ── Poster hero banner ── */}
        <div style={{ position: 'relative', height: '260px', overflow: 'hidden', borderRadius: '20px 20px 0 0' }}>
          <img
            src={movie.poster}
            alt={movie.title}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover',
              objectPosition: 'top',
              display: 'block',
            }}
          />
          {/* Dark gradient so text is readable */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(5,8,15,0.15) 0%, rgba(13,17,23,0.97) 100%)',
          }} />

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              position: 'absolute', top: '14px', right: '14px',
              width: '34px', height: '34px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.18)',
              background: 'rgba(0,0,0,0.55)',
              color: '#f0ede8',
              cursor: 'pointer',
              fontSize: '20px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(8px)',
              lineHeight: 1,
              transition: 'background 0.2s',
              fontFamily: 'sans-serif',
            }}
          >
            ×
          </button>

          {/* Title block overlaid on poster */}
          <div style={{ position: 'absolute', bottom: '20px', left: '26px', right: '26px' }}>
            <div style={{
              fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.14em',
              textTransform: 'uppercase', color: '#c9a84c', marginBottom: '6px',
              display: 'flex', alignItems: 'center', gap: '6px',
            }}>
              🎬 Now Showing
            </div>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(1.5rem, 4vw, 2rem)',
              fontWeight: 700,
              color: '#f0ede8',
              lineHeight: 1.15,
            }}>
              {movie.title}
            </h2>
          </div>
        </div>

        {/* ── Body ── */}
        <div style={{ padding: '22px 26px 28px' }}>

          {/* Meta row */}
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
            {/* Rating */}
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '4px',
              background: 'rgba(201,168,76,0.12)',
              color: '#e8c97a',
              border: '1px solid rgba(201,168,76,0.22)',
              padding: '4px 10px',
              borderRadius: '100px',
              fontSize: '0.8rem',
              fontWeight: 600,
            }}>
              ⭐ {movie.rating}/10
            </span>

            <span style={{ color: '#8a8f9a', fontSize: '0.85rem' }}>{movie.year}</span>

            <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#4a4f5a', display: 'inline-block' }} />

            <span style={{ color: '#8a8f9a', fontSize: '0.85rem' }}>{movie.duration}</span>

            {/* Genre pills */}
            {genres.map((g) => (
              <span
                key={g}
                style={{
                  padding: '4px 12px',
                  borderRadius: '100px',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  background: 'rgba(99,102,241,0.12)',
                  border: '1px solid rgba(99,102,241,0.2)',
                  color: 'rgba(165,180,252,0.9)',
                }}
              >
                {g}
              </span>
            ))}
          </div>

          {/* Director */}
          <div style={{
            fontSize: '0.75rem', fontWeight: 700,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: '#4a4f5a', marginBottom: '12px',
          }}>
            Directed by{' '}
            <span style={{ color: '#c9a84c' }}>{movie.director}</span>
          </div>

          {/* Description */}
          <p style={{
            color: '#8a8f9a',
            fontSize: '0.9rem',
            lineHeight: 1.75,
            marginBottom: '24px',
          }}>
            {movie.description}
          </p>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '20px' }} />

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => onToggleWatchlist(movie)}
              style={{
                flex: 1,
                padding: '12px 20px',
                borderRadius: '100px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: 600,
                fontFamily: '"DM Sans", sans-serif',
                background: isWatchlisted
                  ? 'rgba(255,255,255,0.07)'
                  : 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                color: isWatchlisted ? '#8a8f9a' : '#0a0a0a',
                border: isWatchlisted ? '1px solid rgba(255,255,255,0.1)' : 'none',
                transition: 'all 0.25s ease',
              }}
            >
              {isWatchlisted ? '✓ Remove from Watchlist' : '+ Add to Watchlist'}
            </button>

            <button
              onClick={onClose}
              style={{
                padding: '12px 22px',
                borderRadius: '100px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'transparent',
                color: '#8a8f9a',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                fontFamily: '"DM Sans", sans-serif',
                transition: 'all 0.2s',
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}