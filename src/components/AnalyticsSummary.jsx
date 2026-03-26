// frontend/src/components/AnalyticsSummary.jsx
import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import client from '../api/client.js';

export function AnalyticsSummary({ chartData }) {
  const { userId, habits, tone } = useApp();
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  async function fetchSummary() {
    if (!habits.length || loading) return;
    setLoading(true);
    setExpanded(true);
    try {
      const progressSummary = {
        weeklyData: chartData,
        habits: habits.map(h => h.name),
      };
      const data = await client.post('/ai/chat', {
        userId,
        tone,
        message: `Analyse my last 7 days of habit data: ${JSON.stringify(progressSummary)}. Give me a 3-sentence summary of my performance, identify my weakest day, and suggest one specific improvement for next week.`,
      });
      setSummary(data.data.reply);
    } catch {
      setSummary('Could not load summary. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      background: 'var(--bg)', border: '0.5px solid var(--border)',
      borderRadius: 'var(--radius)', padding: '1rem 1.25rem', marginBottom: '1.5rem',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 11, letterSpacing: 1, color: 'var(--text3)', textTransform: 'uppercase' }}>
          AI Analytics Summary
        </div>
        <button onClick={fetchSummary} disabled={loading} style={{
          fontSize: 12, color: 'var(--purple)', background: 'none',
          border: '0.5px solid var(--purple)', borderRadius: 99, padding: '3px 12px',
        }}>
          {loading ? 'Analysing…' : expanded ? '↻ Refresh' : '✦ Analyse my week'}
        </button>
      </div>

      {expanded && (
        <div style={{ marginTop: 12 }}>
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[100, 80, 60].map(w => (
                <div key={w} style={{ height: 12, borderRadius: 6, background: 'var(--bg2)', width: `${w}%`, opacity: 0.7 }} />
              ))}
            </div>
          ) : (
            <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7 }}>{summary}</p>
          )}
        </div>
      )}
    </div>
  );
}