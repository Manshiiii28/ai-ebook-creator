function SearchBar({ value, onChange }) {
  return (
    <div style={{ position: 'relative', marginBottom: '2rem' }}>
      <span style={{
        position: 'absolute', left: '1rem',
        top: '50%', transform: 'translateY(-50%)',
        fontSize: '1.1rem'
      }}>🔍</span>
      <input
        type="text"
        placeholder="Search your eBooks..."
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '0.85rem 1rem 0.85rem 2.8rem',
          background: '#16161f',
          border: '1px solid #2a2a3a',
          borderRadius: '12px',
          color: '#e8e8f0',
          fontSize: '0.95rem',
          outline: 'none',
          transition: 'border-color 0.2s'
        }}
        onFocus={e => e.target.style.borderColor = '#7c5cfc'}
        onBlur={e => e.target.style.borderColor = '#2a2a3a'}
      />
    </div>
  );
}

export default SearchBar;