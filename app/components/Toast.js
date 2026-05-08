'use client';

import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: '✓',
    remove: '−',
    info: 'ℹ',
  };

  const colors = {
    success: { bg: 'rgba(78,205,196,0.12)', border: 'rgba(78,205,196,0.25)', icon: '#4ecdc4' },
    remove: { bg: 'rgba(201,168,76,0.1)', border: 'rgba(201,168,76,0.2)', icon: '#c9a84c' },
    info: { bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.1)', icon: '#8a8f9a' },
  };

  const c = colors[type] || colors.info;

  return (
    <div
      className="toast"
      style={{ borderColor: c.border, background: '#111720' }}
      role="alert"
    >
      <div
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: c.bg,
          border: `1px solid ${c.border}`,
          color: c.icon,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {icons[type]}
      </div>
      <span style={{ color: '#f0ede8', fontSize: '0.875rem', flex: 1 }}>
        {message}
      </span>
      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: '#4a4f5a',
          cursor: 'pointer',
          fontSize: '18px',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          transition: 'color 0.2s',
          flexShrink: 0,
        }}
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  );
}