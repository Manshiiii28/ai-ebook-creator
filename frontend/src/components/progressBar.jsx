function ProgressBar({ progress, total, currentChapter }) {
  const pct = total > 0 ? Math.round((progress / total) * 100) : 0;

  return (
    <div style={{
      background: '#16161f',
      border: '1px solid #2a2a3a',
      borderRadius: '16px',
      padding: '1.5rem',
      marginBottom: '1.5rem'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <span style={{ color: '#e8e8f0', fontWeight: '600' }}>✨ Generating eBook...</span>
        <span style={{ color: '#7c5cfc', fontWeight: '700' }}>{pct}%</span>
      </div>
      <div style={{ background: '#111118', borderRadius: '50px', height: '10px', overflow: 'hidden', marginBottom: '0.75rem' }}>
        <div style={{
          width: pct + '%', height: '100%',
          background: 'linear-gradient(90deg, #7c5cfc, #fc5c7d)',
          borderRadius: '50px', transition: 'width 0.5s ease'
        }} />
      </div>
      <p style={{ color: '#6b6b8a', fontSize: '0.85rem' }}>📝 Writing: {currentChapter || 'Initializing...'}</p>
      <p style={{ color: '#6b6b8a', fontSize: '0.75rem', marginTop: '0.3rem' }}>{progress} of {total} chapters done</p>
    </div>
  );
}

export default ProgressBar;