// frontend/src/App.jsx
import { useState } from 'react';
import { useApp } from './context/AppContext.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { HabitForm } from './components/HabitForm.jsx';

export default function App() {
  const { habits } = useApp();
  const [showForm, setShowForm] = useState(false);

  if (habits.length === 0 || showForm) {
    return <HabitForm onDone={() => setShowForm(false)} />;
  }

  return <Dashboard onNewHabits={() => setShowForm(true)} />;
}