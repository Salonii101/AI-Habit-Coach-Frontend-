// frontend/src/components/ChatWidget.jsx
import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import client from '../api/client.js';

export function ChatWidget() {
  const { userId, habits, tone } = useApp();
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hi! I'm your habit coach. Ask me anything about your habits or progress." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const suggestions = ['How do I stay consistent?', 'Give me a recovery plan', 'Make my goal harder'];

  async function send(text) {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setLoading(true);
    try {
      const data = await client.post('/ai/chat', { userId, message: msg, tone });
      setMessages(prev => [...prev, { role: 'ai', text: data.data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'ai', text: 'Sorry, I had trouble responding. Try again!' }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ background: 'var(--bg)', border: '0.5px solid var(--border)', borderRadius: 'var(--radius)', padding: '1rem 1.25rem' }}>
      <div style={{ fontSize: 11, letterSpacing: 1, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 10 }}>Ask your coach</div>

      <div style={{ minHeight: 80, maxHeight: 200, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 10 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            fontSize: 13, lineHeight: 1.5, padding: '8px 12px',
            borderRadius: 12, maxWidth: '88%', alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            background: m.role === 'user' ? 'var(--purple)' : 'var(--bg2)',
            color: m.role === 'user' ? 'white' : 'var(--text)',
            borderRadius: m.role === 'user' ? '12px 12px 3px 12px' : '12px 12px 12px 3px',
          }}>
            {m.text}
          </div>
        ))}
        {loading && (
          <div style={{ fontSize: 13, padding: '8px 12px', background: 'var(--bg2)', borderRadius: '12px 12px 12px 3px', alignSelf: 'flex-start', color: 'var(--text3)' }}>
            Thinking...
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
        {suggestions.map(s => (
          <button key={s} onClick={() => send(s)} style={{
            fontSize: 11, padding: '3px 10px', borderRadius: 99,
            background: 'var(--bg2)', border: '0.5px solid var(--border)',
            color: 'var(--text2)', transition: 'all 0.12s',
          }}>{s}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask anything about your habits…"
          style={{
            flex: 1, fontSize: 13, padding: '8px 12px',
            border: '0.5px solid var(--border2)', borderRadius: 'var(--radius-sm)',
            background: 'var(--bg)', color: 'var(--text)', outline: 'none',
          }}
        />
        <button onClick={() => send()} style={{
          background: 'var(--purple)', color: 'white', border: 'none',
          borderRadius: 'var(--radius-sm)', padding: '8px 16px', fontSize: 13,
        }}>Send</button>
      </div>
    </div>
  );
}