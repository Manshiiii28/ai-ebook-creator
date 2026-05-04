import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import MusicPlayer from './MusicPlayer';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      document.body.classList.add('light');
      setDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (dark) {
      document.body.classList.add('light');
      localStorage.setItem('theme', 'light');
      setDark(false);
    } else {
      document.body.classList.remove('light');
      localStorage.setItem('theme', 'dark');
      setDark(true);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav style={{
      background: '#111118',
      borderBottom: '1px solid #2a2a3a',
      padding: '1rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <Link to="/" style={{
        fontSize: '1.4rem',
        fontWeight: '900',
        background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textDecoration: 'none'
      }}>
        📖 BookForge AI
      </Link>

      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>

        {/* Dark/Light Toggle */}
        <button onClick={toggleTheme} style={{
          background: 'rgba(124,92,252,0.1)',
          border: '1px solid rgba(124,92,252,0.3)',
          borderRadius: '8px',
          padding: '0.5rem 0.75rem',
          cursor: 'pointer',
          fontSize: '1rem',
          color: '#e8e8f0'
        }}>
          {dark ? '☀️' : '🌙'}
        </button>

        {/* Music Player */}
        <MusicPlayer />

        {token ? (
          <>
            <Link to="/profile" style={{
              width: '36px', height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: '700', fontSize: '0.9rem',
              textDecoration: 'none'
            }}>
              {user.name?.charAt(0).toUpperCase()}
            </Link>
            <Link to="/dashboard" className="btn btn-outline"
              style={{ textDecoration: 'none', padding: '0.5rem 1rem' }}>
              Dashboard
            </Link>
            <Link to="/create" className="btn btn-primary"
              style={{ textDecoration: 'none', padding: '0.5rem 1rem' }}>
              + Create
            </Link>
            <button className="btn btn-outline" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline"
              style={{ textDecoration: 'none', padding: '0.5rem 1rem' }}>
              Login
            </Link>
            <Link to="/register" className="btn btn-primary"
              style={{ textDecoration: 'none', padding: '0.5rem 1rem' }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;