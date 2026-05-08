'use client';

import { useState } from 'react';

export default function MovieCard({ movie, isWatchlisted, onToggleWatchlist, onOpenModal }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpenModal(movie)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpenModal(movie)}
      aria-label={`View details for ${movie.title}`}
      style={{
        background: '#111720',
        borderRadius: '16px',
        overflow: 'hidden',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: hovered
          ? 'rgba(201,168,76,0.2)'
          : isWatchlisted
          ? 'rgba(201,168,76,0.25)'
          : 'rgba(255,255,255,0.06)',
        cursor: 'pointer',
        position: 'relative',
        transform: hovered ? 'translateY(-6px) scale(1.01)' : 'translateY(0) scale(1)',
        boxShadow: hovered
          ? '0 24px 60px rgba(0,0,0,0.65), 0 0 0 1px rgba(201,168,76,0.18)'
          : '0 4px 20px rgba(0,0,0,0.3)',
        transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s ease, border-color 0.3s ease',
      }}
    >
      {/* Poster */}
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '2/3' }}>
        {/* Skeleton */}
        {!imgLoaded && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg, #111720 25%, #1c2535 50%, #111720 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.6s infinite',
          }} />
        )}

        <img
          src={imgError
            ? `https://placehold.co/300x450/111720/4a4f5a?text=${encodeURIComponent(movie.title)}`
            : movie.poster}
          alt={movie.title}
          onLoad={() => setImgLoaded(true)}
          onError={() => { setImgError(true); setImgLoaded(true); }}
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'top',
            display: 'block',
            opacity: imgLoaded ? 1 : 0,
            transition: 'opacity 0.4s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1)',
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
          }}
        />

        {/* Hover gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(8,11,17,0.92) 0%, transparent 55%)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.35s ease',
          pointerEvents: 'none',
        }} />

        {/* Watchlist button — only on hover, positioned absolutely */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '12px',
          transform: hovered ? 'translateY(0)' : 'translateY(12px)',
          opacity: hovered ? 1 : 0,
          transition: 'all 0.3s ease',
          pointerEvents: hovered ? 'auto' : 'none',
        }}>
          <button
            onClick={(e) => { e.stopPropagation(); onToggleWatchlist(movie); }}
            style={{
              width: '100%',
              padding: '9px',
              borderRadius: '10px',
              border: isWatchlisted
                ? '1px solid rgba(201,168,76,0.4)'
                : '1px solid rgba(255,255,255,0.18)',
              background: isWatchlisted
                ? 'rgba(201,168,76,0.18)'
                : 'rgba(10,12,20,0.75)',
              color: isWatchlisted ? '#e8c97a' : '#f0ede8',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '5px',
              fontFamily: '"DM Sans", sans-serif',
              transition: 'background 0.2s',
            }}
          >
            {isWatchlisted ? '✓ In Watchlist' : '+ Add to Watchlist'}
          </button>
        </div>

        {/* Rating badge */}
        <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '3px',
            background: 'rgba(201,168,76,0.15)',
            color: '#e8c97a',
            border: '1px solid rgba(201,168,76,0.25)',
            padding: '3px 8px',
            borderRadius: '100px',
            fontSize: '0.75rem',
            fontWeight: 600,
            backdropFilter: 'blur(8px)',
          }}>
            ⭐ {movie.rating}
          </span>
        </div>

        {/* Trending badge */}
        {movie.trending && (
          <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
            <span style={{
              background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
              color: '#0a0a0a',
              fontSize: '0.62rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '3px 8px',
              borderRadius: '100px',
            }}>
              Trending
            </span>
          </div>
        )}
      </div>

      {/* Card info */}
      <div style={{ padding: '13px 14px 15px' }}>
        <h3 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize: '0.95rem',
          fontWeight: 600,
          color: '#f0ede8',
          marginBottom: '5px',
          lineHeight: 1.3,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {movie.title}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ color: '#8a8f9a', fontSize: '0.78rem' }}>
            {movie.year} · {movie.duration}
          </span>
          <span style={{ color: '#4a4f5a', fontSize: '0.72rem' }}>
            {Array.isArray(movie.genre) ? movie.genre[0] : movie.genre}
          </span>
        </div>
      </div>
    </div>
  );
}