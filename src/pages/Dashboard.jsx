// frontend/src/pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { StatsRow } from '../components/StatsRow.jsx';
import { HabitCard } from '../components/HabitCard.jsx';
import { HabitDetail } from '../components/HabitDetail.jsx';
import { ChecklistPanel } from '../components/CheckListPanel.jsx';
import { ChatWidget } from '../components/ChatWidget.jsx';
import { WeeklyChart } from '../components/WeeklyChart.jsx';
import { MotivationCard } from '../components/MotivationCard.jsx';
import { AnalyticsSummary } from '../components/AnalyticsSummary.jsx';
import client from '../api/client.js';

export function Dashboard({ onNewHabits }) {
  const { habits, checklist, analytics, setAnalytics, userId, theme, toggleTheme } = useApp();
  const [activeHabit, setActiveHabit] = useState(0);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const data = await client.get(`/analytics?userId=${userId}&range=7`);
        setAnalytics(data.data);
        setChartData(data.data.dailyData || []);
      } catch {}
    }
    fetchAnalytics();
  }, [checklist]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '1.5rem 1rem 3rem' }}>

      {/* Topbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, letterSpacing: -0.5 }}>
          habit<span style={{ fontStyle: 'italic', color: 'var(--purple)' }}>coach</span>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text3)', background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: 99, padding: '4px 12px' }}>
            {new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}
          </span>
          <button onClick={toggleTheme} style={{
            fontSize: 13, background: 'var(--bg2)', border: '0.5px solid var(--border)',
            borderRadius: 99, padding: '4px 14px', color: 'var(--text)',
          }}>
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
          <button onClick={onNewHabits} style={{
            fontSize: 13, background: 'var(--purple)', color: 'white',
            border: 'none', borderRadius: 99, padding: '4px 14px',
          }}>
            + New
          </button>
        </div>
      </div>

      {/* Greeting */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 28 }}>{greeting} ✦</h2>
        <p style={{ fontSize: 14, color: 'var(--text2)', marginTop: 6 }}>
          {checklist.filter(t => !t.done).length} tasks remaining today.
        </p>
      </div>

      {/* Stats */}
      <StatsRow checklist={checklist} analytics={analytics} />

      {/* AI Motivation */}
      <MotivationCard />

      {/* Habit cards */}
      <div style={{ fontSize: 11, letterSpacing: 1, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 10 }}>Your habits</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginBottom: '1.5rem' }}>
        {habits.map((h, i) => (
          <HabitCard key={h.id} habit={h} index={i} checklist={checklist}
            isActive={activeHabit === i} onClick={() => setActiveHabit(i)} />
        ))}
      </div>

      {/* Habit detail (shows on card click) */}
      <HabitDetail habit={habits[activeHabit]} />

      {/* Checklist + Chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 14, marginBottom: '1.5rem' }}>
        <div style={{ background: 'var(--bg)', border: '0.5px solid var(--border)', borderRadius: 'var(--radius)', padding: '1rem 1.25rem' }}>
          <div style={{ fontSize: 11, letterSpacing: 1, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 12 }}>Today's checklist</div>
          <ChecklistPanel />
        </div>
        <div style={{ background: 'var(--bg)', border: '0.5px solid var(--border)', borderRadius: 'var(--radius)', padding: '1rem 1.25rem' }}>
          <div style={{ fontSize: 11, letterSpacing: 1, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 14 }}>Weekly progress</div>
          <WeeklyChart data={chartData} />
          {analytics && (
            <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 14, lineHeight: 1.6 }}>
              Weekly average: <strong>{analytics.weeklyAvg}%</strong> completion rate.
            </p>
          )}
        </div>
      </div>

      {/* AI Analytics Summary */}
      <AnalyticsSummary chartData={chartData} />

      {/* Chat */}
      <ChatWidget />
    </div>
  );
}