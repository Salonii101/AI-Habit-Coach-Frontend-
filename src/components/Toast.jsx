import { useState, useEffect, createContext, useContext, useCallback } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  const colors = {
    success: { bg: 'var(--teal-light)', text: '#0F6E56', border: '#5DCAA5' },
    error:   { bg: 'var(--coral-light)', text: '#993C1D', border: '#F0997B' },
    info:    { bg: 'var(--purple-light)', text: 'var(--purple-dark)', border: '#AFA9EC' },
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div style={{ position: 'fixed', bottom: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 1000 }}>
        {toasts.map(t => {
          const c = colors[t.type] || colors.success;
          return (
            <div key={t.id} style={{
              background: c.bg, color: c.text, border: `0.5px solid ${c.border}`,
              borderRadius: 'var(--radius-sm)', padding: '10px 16px',
              fontSize: 13, fontWeight: 500, maxWidth: 280,
              animation: 'slideIn 0.2s ease',
            }}>
              {t.message}
            </div>
          );
        })}
      </div>
      <style>{`@keyframes slideIn { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);