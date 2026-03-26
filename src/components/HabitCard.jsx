// frontend/src/components/HabitCard.jsx
import { ProgressBar } from './ProgressBar.jsx';

const ICONS = ['📚', '🧘', '🏃', '💧', '🍎', '✍️', '🎯', '💪'];
const COLORS = ['teal', 'purple', 'amber', 'coral'];
const BG = { teal: 'var(--teal-light)', purple: 'var(--purple-light)', amber: 'var(--amber-light)', coral: 'var(--coral-light)' };

export function HabitCard({ habit, index, checklist, isActive, onClick }) {
  const color = COLORS[index % COLORS.length];
  const icon = ICONS[index % ICONS.length];
  const tasks = checklist.filter(t => t.habitId === habit.id);
  const done = tasks.filter(t => t.done).length;
  const pct = tasks.length > 0 ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <div onClick={onClick} style={{
      background: 'var(--bg)',
      border: isActive ? `1.5px solid var(--purple)` : '0.5px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '1.1rem 1.25rem',
      cursor: 'pointer',
      transition: 'border-color 0.15s, transform 0.15s',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {isActive && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--purple)' }} />
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: BG[color], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
          {icon}
        </div>
        <span style={{
          fontSize: 11, fontWeight: 500, padding: '3px 9px',
          borderRadius: 99, background: 'var(--bg2)',
          border: '0.5px solid var(--border)', color: 'var(--text2)',
        }}>
          {habit.breakdown?.microTasks?.length || 0} tasks
        </span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{habit.name}</div>
      <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 12 }}>
        {habit.frequency} · {habit.preferredTime} · {habit.difficulty}
      </div>
      <ProgressBar pct={pct} color={color} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <span style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 500 }}>{pct}% today</span>
        <span style={{ fontSize: 11, color: 'var(--text3)' }}>{done}/{tasks.length} done</span>
      </div>
    </div>
  );
}