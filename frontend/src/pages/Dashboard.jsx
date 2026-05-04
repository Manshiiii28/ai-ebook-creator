import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import EbookCard from '../components/EbookCard';
import SearchBar from '../components/SearchBar';

function Dashboard() {
  const [ebooks, setEbooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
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

  const deleteBook = async (id) => {
    if (!window.confirm('Delete this eBook?')) return;
    try {
      await axios.delete('http://localhost:5000/api/ebook/' + id, {
        headers: { Authorization: 'Bearer ' + token }
      });
      setEbooks(ebooks.filter(e => e._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const filtered = ebooks.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase()) ||
    e.topic?.toLowerCase().includes(search.toLowerCase())
  );

  const totalWords = ebooks.reduce((sum, e) => {
    return sum + e.chapters.reduce((s, c) => s + (c.content?.split(' ').length || 0), 0);
  }, 0);

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '900' }}>My eBooks 📚</h1>
          <p style={{ color: '#6b6b8a' }}>Welcome back, {user.name}!</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => navigate('/profile')} className="btn btn-outline">
            👤 Profile
          </button>
          <Link to="/create" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            + Create eBook
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { icon: '📚', label: 'Total eBooks', value: ebooks.length },
          { icon: '📝', label: 'Total Chapters', value: ebooks.reduce((s, e) => s + e.chapters.length, 0) },
          { icon: '✍️', label: 'Words Written', value: totalWords.toLocaleString() }
        ].map((stat, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '1.5rem' }}>{stat.icon}</div>
            <div style={{
              fontSize: '1.5rem', fontWeight: '900',
              background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
            }}>{stat.value}</div>
            <div style={{ color: '#6b6b8a', fontSize: '0.78rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <SearchBar value={search} onChange={setSearch} />

      {/* Books Grid */}
      {loading ? (
        <p style={{ color: '#6b6b8a', textAlign: 'center', padding: '3rem' }}>Loading...</p>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📖</div>
          <h3 style={{ marginBottom: '0.5rem' }}>
            {search ? 'No eBooks found!' : 'No eBooks yet!'}
          </h3>
          <p style={{ color: '#6b6b8a', marginBottom: '1.5rem' }}>
            {search ? 'Try different search terms' : 'Create your first AI-powered eBook'}
          </p>
          {!search && (
            <Link to="/create" className="btn btn-primary" style={{ textDecoration: 'none' }}>
              Create eBook
            </Link>
          )}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {filtered.map(ebook => (
            <EbookCard key={ebook._id} ebook={ebook} onDelete={deleteBook} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;