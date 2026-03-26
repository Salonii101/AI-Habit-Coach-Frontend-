// frontend/src/components/ChecklistPanel.jsx
import { useApp } from '../context/AppContext.jsx';
import { useHabits } from '../hooks/useHabits.js';
import { useToast } from './Toast.jsx';

export function ChecklistPanel() {
  const { checklist, setChecklist, setAnalytics } = useApp();
  const { completeTask } = useHabits();
  const { addToast } = useToast();

  async function handleToggle(task) {
    if (task.done) return;
    const result = await completeTask(task.id);
    if (result) {
      setChecklist(prev => prev.map(t => t.id === task.id ? { ...t, done: true } : t));
      setAnalytics(prev => ({ ...prev, ...result.analytics }));
      const allDone = result.analytics.todayDone === result.analytics.todayTotal;
      addToast(allDone ? '🎉 All tasks done today!' : '✓ Task completed!', allDone ? 'info' : 'success');
    }
  }

  if (checklist.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text3)', fontSize: 14 }}>
        No tasks yet — generate your habits first!
      </div>
    );
  }

  return (
    <ul style={{ listStyle: 'none' }}>
      {checklist.map(task => (
        <li key={task.id} onClick={() => handleToggle(task)} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '9px 0', borderBottom: '0.5px solid var(--border)',
          cursor: task.done ? 'default' : 'pointer',
          opacity: task.done ? 0.6 : 1, transition: 'opacity 0.2s',
        }}>
          <div style={{
            width: 18, height: 18, borderRadius: 6, flexShrink: 0,
            border: task.done ? 'none' : '1.5px solid var(--border2)',
            background: task.done ? 'var(--purple)' : 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.15s',
          }}>
            {task.done && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
          </div>
          <span style={{ fontSize: 13, flex: 1, textDecoration: task.done ? 'line-through' : 'none', color: task.done ? 'var(--text3)' : 'var(--text)' }}>
            {task.title}
          </span>
          <span style={{ fontSize: 11, color: 'var(--text3)', background: 'var(--bg2)', borderRadius: 4, padding: '1px 6px', whiteSpace: 'nowrap' }}>
            {task.timeWindow}
          </span>
        </li>
      ))}
    </ul>
  );
}