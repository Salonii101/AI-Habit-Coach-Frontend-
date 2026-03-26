// frontend/src/components/MotivationCard.jsx
import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext.jsx';
import client from '../api/client.js';

export function MotivationCard() {
  const { userId, habits, tone } = useApp();
  const [motivation, setMotivation] = useState(null);
  const [loading, setLoading] = useState(false);

  const tagColors = {
    'crushing-it':  { bg: 'var(--teal-light)',   text: '#0F6E56' },
    'on-track':     { bg: 'var(--purple-light)',  text: 'var(--purple-dark)' },
    'recovering':   { bg: 'var(--amber-light)',   text: '#854F0B' },
    'just-starting':{ bg: 'var(--coral-light)',   text: '#993C1D' },
  };

  async function fetchMotivation() {
    if (!habits.length) return;
    setLoading(true);
    try {
      const data = await client.post('/ai/motivation', {
        userId,
        habitId: habits[0].id,
        tone,
      });
      setMotivation(data.data);
    } catch {}
    finally { setLoading(false); }
  }

  useEffect(() => { fetchMotivation(); }, [habits.length]);

  if (!habits.length) return null;

  const tag = motivation?.tag || 'just-starting';
  const colors = tagColors[tag] || tagColors['just-starting'];

  return (
    <div style={{
      background: 'var(--purple-light)',
      border: '0.5px solid #AFA9EC',
      borderRadius: 'var(--radius)',
      padding: '1rem 1.25rem',
      marginBottom: '1.5rem',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1, color: 'var(--purple-dark)', textTransform: 'uppercase' }}>
          AI Coach
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {motivation?.tag && (
            <span style={{ fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 99, background: colors.bg, color: colors.text }}>
              {motivation.tag}
            </span>
          )}
          <button onClick={fetchMotivation} style={{
            fontSize: 11, color: 'var(--purple-dark)', background: 'none',
            border: '0.5px solid #AFA9EC', borderRadius: 99, padding: '2px 10px',
          }}>
            {loading ? '...' : '↻ Refresh'}
          </button>
        </div>
      </div>

      {loading && !motivation ? (
        <div style={{ height: 40, background: '#CECBF6', borderRadius: 6, opacity: 0.5 }} />
      ) : (
        <>
          <p style={{ fontSize: 13, color: '#3C3489', lineHeight: 1.6, marginBottom: motivation?.tip ? 8 : 0 }}>
            {motivation?.message || 'Loading your coaching message…'}
          </p>
          {motivation?.tip && (
            <p style={{ fontSize: 12, color: '#534AB7', lineHeight: 1.5, borderTop: '0.5px solid #AFA9EC', paddingTop: 8, marginTop: 4 }}>
              💡 {motivation.tip}
            </p>
          )}
        </>
      )}
    </div>
  );
}
