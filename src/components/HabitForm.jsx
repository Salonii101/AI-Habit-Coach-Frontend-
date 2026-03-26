// frontend/src/components/HabitForm.jsx
import { useState } from 'react';
import { useHabits } from '../hooks/useHabits.js';
import { useApp } from '../context/AppContext.jsx';

const TIMES = ['morning', 'afternoon', 'evening', 'anytime'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];
const TONES = ['supportive', 'strict', 'friendly'];

const emptyHabit = { name: '', frequency: 'daily', preferredTime: 'evening', difficulty: 'medium', tone: 'supportive' };

export function HabitForm({ onDone }) {
  const [habitInputs, setHabitInputs] = useState([{ ...emptyHabit }]);
  const { generateHabits, loading, error } = useHabits();
  const { setTone } = useApp();

  function updateHabit(i, field, value) {
    setHabitInputs(prev => prev.map((h, idx) => idx === i ? { ...h, [field]: value } : h));
  }

  function addHabit() {
    if (habitInputs.length < 3) setHabitInputs(prev => [...prev, { ...emptyHabit }]);
  }

  function removeHabit(i) {
    setHabitInputs(prev => prev.filter((_, idx) => idx !== i));
  }

  async function handleSubmit() {
    const valid = habitInputs.filter(h => h.name.trim());
    if (valid.length === 0) return;
    setTone(valid[0].tone);
    await generateHabits(valid);
    onDone();
  }

  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: '2rem 1rem' }}>
      <h2 style={{ fontSize: 32, marginBottom: 8 }}>Set up your habits</h2>
      <p style={{ color: 'var(--text2)', marginBottom: 2, fontSize: 14 }}>Add 1–3 habits and let AI build your plan.</p>

      {habitInputs.map((habit, i) => (
        <div key={i} style={{ background: 'var(--bg)', border: '0.5px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.25rem', marginBottom: 12, marginTop: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1 }}>Habit {i + 1}</span>
            {habitInputs.length > 1 && (
              <button onClick={() => removeHabit(i)} style={{ fontSize: 12, color: 'var(--text3)', background: 'none', border: 'none', padding: 0 }}>Remove</button>
            )}
          </div>

          <input
            value={habit.name}
            onChange={e => updateHabit(i, 'name', e.target.value)}
            placeholder='e.g. "Read 30 minutes daily"'
            style={{ width: '100%', fontSize: 14, padding: '10px 12px', border: '0.5px solid var(--border2)', borderRadius: 'var(--radius-sm)', background: 'var(--bg)', color: 'var(--text)', outline: 'none', marginBottom: 12 }}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {[['preferredTime', TIMES], ['difficulty', DIFFICULTIES], ['tone', TONES]].map(([field, options]) => (
              <div key={field}>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4, textTransform: 'capitalize' }}>{field.replace('preferred', '')}</div>
                <select value={habit[field]} onChange={e => updateHabit(i, field, e.target.value)}
                  style={{ width: '100%', fontSize: 13, padding: '7px 10px', border: '0.5px solid var(--border2)', borderRadius: 'var(--radius-sm)', background: 'var(--bg)', color: 'var(--text)', outline: 'none' }}>
                  {options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>
      ))}

      {habitInputs.length < 3 && (
        <button onClick={addHabit} style={{ fontSize: 13, color: 'var(--purple)', background: 'none', border: '0.5px dashed var(--purple)', borderRadius: 'var(--radius-sm)', padding: '8px 16px', width: '100%', marginBottom: 16 }}>
          + Add another habit
        </button>
      )}

      {error && <div style={{ color: '#E24B4A', fontSize: 13, marginBottom: 12 }}>{error}</div>}

      <button onClick={handleSubmit} disabled={loading} style={{
        width: '100%', padding: '12px', fontSize: 15, fontWeight: 500,
        background: loading ? 'var(--text3)' : 'var(--purple)', color: 'white',
        border: 'none', borderRadius: 'var(--radius)', transition: 'background 0.2s',
      }}>
        {loading ? 'Building your plan… (~10s)' : 'Generate my habit plan ✦'}
      </button>
    </div>
  );
}