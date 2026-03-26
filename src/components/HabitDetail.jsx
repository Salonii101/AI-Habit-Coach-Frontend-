// frontend/src/components/HabitDetail.jsx
export function HabitDetail({ habit }) {
  if (!habit) return null;
  const { breakdown } = habit;
  if (!breakdown) return null;

  return (
    <div style={{
      background: 'var(--bg)', border: '0.5px solid var(--border)',
      borderRadius: 'var(--radius)', padding: '1rem 1.25rem', marginBottom: '1.5rem',
    }}>
      <div style={{ fontSize: 11, letterSpacing: 1, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 12 }}>
        Habit breakdown
      </div>

      <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 14, lineHeight: 1.6 }}>
        🎯 {breakdown.goal}
      </p>

      {breakdown.pillars?.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 8, fontWeight: 500 }}>Pillars</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {breakdown.pillars.map((p, i) => (
              <div key={i} style={{
                padding: '8px 12px', background: 'var(--bg2)',
                borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--purple)',
              }}>
                <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 2 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text2)' }}>{p.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {breakdown.reasons?.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 8, fontWeight: 500 }}>Why it matters</div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {breakdown.reasons.map((r, i) => (
              <li key={i} style={{ fontSize: 12, color: 'var(--text2)', paddingLeft: 12, position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--teal)' }}>✓</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}