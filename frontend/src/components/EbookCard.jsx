import { Link } from 'react-router-dom';

function EbookCard({ ebook, onDelete }) {
  const colors = [
    'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
    'linear-gradient(135deg, #f5c842, #fc5c7d)',
    'linear-gradient(135deg, #4ade80, #7c5cfc)',
    'linear-gradient(135deg, #fc5c7d, #f5c842)',
  ];
  const color = colors[ebook.title.length % colors.length];

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ background: color, borderRadius: '10px', padding: '2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem' }}>📖</div>
      </div>
      <div>
        <h3 style={{ marginBottom: '0.3rem', fontSize: '1.1rem' }}>{ebook.title}</h3>
        <p style={{ color: '#6b6b8a', fontSize: '0.85rem' }}>by {ebook.author || 'Unknown'}</p>
        <p style={{ color: '#6b6b8a', fontSize: '0.8rem', marginTop: '0.3rem' }}>
          {ebook.chapters?.length} chapters • {ebook.language}
        </p>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Link to={'/ebook/' + ebook._id} className="btn btn-outline"
          style={{ flex: 1, textDecoration: 'none', textAlign: 'center', padding: '0.5rem' }}>
          View
        </Link>
        <button className="btn" onClick={() => onDelete(ebook._id)}
          style={{ background: 'rgba(252,92,125,0.15)', color: '#fc5c7d', border: '1px solid rgba(252,92,125,0.3)', padding: '0.5rem 1rem' }}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default EbookCard;