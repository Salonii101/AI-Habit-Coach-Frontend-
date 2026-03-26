// frontend/src/components/ProgressBar.jsx
export function ProgressBar({ pct, color = 'purple', height = 6 }) {
  const colors = {
    purple: 'var(--purple)',
    teal: 'var(--teal)',
    amber: 'var(--amber)',
    coral: 'var(--coral)',
  };
  return (
    <div style={{ background: 'var(--bg3)', borderRadius: 99, height, overflow: 'hidden' }}>
      <div style={{
        width: `${Math.min(pct, 100)}%`,
        height: '100%',
        background: colors[color] || colors.purple,
        borderRadius: 99,
        transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
      }} />
    </div>
  );
}