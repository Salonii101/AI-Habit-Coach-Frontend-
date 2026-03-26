// frontend/src/components/StatsRow.jsx
import { ProgressBar } from './ProgressBar.jsx';

export function StatsRow({ checklist, analytics }) {
  const done = checklist.filter(t => t.done).length;
  const total = checklist.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const stats = [
    { label: 'Today', value: `${pct}%`, sub: `${done} / ${total} done`, color: '#7F77DD' },
    { label: 'Streak', value: `🔥 ${analytics?.currentStreak || 0}`, sub: 'days running', color: '#EF9F27' },
    { label: 'Weekly avg', value: `${analytics?.weeklyAvg || 0}%`, sub: 'completion rate', color: '#1D9E75' },
    { label: 'Best streak', value: analytics?.longestStreak || 0, sub: 'days all time', color: 'var(--text)' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: '1.5rem' }}>
      {stats.map(s => (
        <div key={s.label} style={{
          background: 'var(--bg2)', borderRadius: 'var(--radius-sm)',
          padding: '14px 16px', border: '0.5px solid var(--border)',
        }}>
          <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>{s.label}</div>
          <div style={{ fontSize: 22, fontWeight: 500, color: s.color }}>{s.value}</div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{s.sub}</div>
        </div>
      ))}
    </div>
  );
}