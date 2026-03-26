// frontend/src/context/AppContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [userId] = useState(() => {
    const id = localStorage.getItem('userId') || `user_${Date.now()}`;
    localStorage.setItem('userId', id);
    return id;
  });
  const [habits, setHabits] = useState(() => {
    try { return JSON.parse(localStorage.getItem('habits') || '[]'); } catch { return []; }
  });
  const [checklist, setChecklist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('checklist') || '[]'); } catch { return []; }
  });
  const [analytics, setAnalytics] = useState(null);
  const [tone, setTone] = useState(() => localStorage.getItem('tone') || 'supportive');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('checklist', JSON.stringify(checklist));
  }, [checklist]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      userId, tone, setTone,
      habits, setHabits,
      checklist, setChecklist,
      analytics, setAnalytics,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);