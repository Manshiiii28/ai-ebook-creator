import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Profile() {
  const [ebooks, setEbooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/ebook/my-books', {
        headers: { Authorization: 'Bearer ' + token }
      });
      setEbooks(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const totalWords = ebooks.reduce((sum, e) => {
    return sum + e.chapters.reduce((s, c) => s + (c.content?.split(' ').length || 0), 0);
  }, 0);

  const totalChapters = ebooks.reduce((sum, e) => sum + e.chapters.length, 0);

  return (
    <div className="container" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>

      {/* Profile Header */}
      <div style={{
        background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
        borderRadius: '20px',
        padding: '2.5rem',
        textAlign: 'center',
        marginBottom: '2rem'
      }}>
        <div style={{
          width: '80px', height: '80px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem',
          margin: '0 auto 1rem'
        }}>
          {user.name?.charAt(0).toUpperCase()}
        </div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '900', color: '#fff', marginBottom: '0.3rem' }}>
          {user.name}
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)' }}>{user.email}</p>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        {[
          { icon: '📚', label: 'eBooks Created', value: ebooks.length },
          { icon: '📝', label: 'Total Chapters', value: totalChapters },
          { icon: '✍️', label: 'Words Written', value: totalWords.toLocaleString() }
        ].map((stat, i) => (
          <div key={i} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
            <div style={{
              fontSize: '1.8rem', fontWeight: '900',
              background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>{stat.value}</div>
            <div style={{ color: '#6b6b8a', fontSize: '0.8rem', marginTop: '0.3rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Books */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>📖 Recent eBooks</h3>
        {loading ? (
          <p style={{ color: '#6b6b8a' }}>Loading...</p>
        ) : ebooks.length === 0 ? (
          <p style={{ color: '#6b6b8a' }}>No eBooks yet!</p>
        ) : (
          ebooks.slice(0, 5).map((e, i) => (
            <div key={i} onClick={() => navigate('/ebook/' + e._id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '0.75rem',
                borderRadius: '10px',
                cursor: 'pointer',
                marginBottom: '0.5rem',
                transition: 'background 0.2s'
              }}
              onMouseEnter={el => el.currentTarget.style.background = 'rgba(124,92,252,0.1)'}
              onMouseLeave={el => el.currentTarget.style.background = 'transparent'}
            >
              <div style={{
                width: '40px', height: '40px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem', flexShrink: 0
              }}>📖</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: '600', marginBottom: '0.2rem' }}>{e.title}</p>
                <p style={{ color: '#6b6b8a', fontSize: '0.8rem' }}>
                  {e.chapters.length} chapters • {e.language}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      <button className="btn btn-outline" onClick={() => navigate('/dashboard')}
        style={{ width: '100%', marginTop: '1rem' }}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default Profile;