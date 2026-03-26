// frontend/src/hooks/useHabits.js
import { useState } from 'react';
import client from '../api/client.js';
import { useApp } from '../context/AppContext.jsx';

export function useHabits() {
  const { userId, setHabits, setChecklist } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function generateHabits(habitsInput) {
    setLoading(true);
    setError(null);
    try {
      const data = await client.post('/habits/generate', { userId, habits: habitsInput });
      setHabits(data.data.habits);
      setChecklist(data.data.todayChecklist);
      return data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  async function completeTask(taskId) {
    try {
      const data = await client.post('/habits/checklist/complete', {
        userId,
        taskId,
        completedAt: new Date().toISOString(),
      });
      return data.data;
    } catch (err) {
      setError(err.message);
    }
  }

  async function fetchChecklist() {
    try {
      const data = await client.get(`/habits/checklist?userId=${userId}`);
      setChecklist(data.data);
    } catch (err) {
      setError(err.message);
    }
  }

  return { generateHabits, completeTask, fetchChecklist, loading, error };
}