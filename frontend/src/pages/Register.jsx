import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!name || !email || !password) {
      setError('Please fill all fields');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ width: '100%', maxWidth: '420px' }}>
        <h2 style={{ marginBottom: '0.5rem', fontSize: '1.8rem', fontWeight: '900' }}>Create Account 🚀</h2>
        <p style={{ color: '#6b6b8a', marginBottom: '1.5rem' }}>Start creating AI eBooks today!</p>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: '#6b6b8a' }}>Name</label>
          <input className="input" type="text" placeholder="Your name"
            value={name} onChange={e => setName(e.target.value)} />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: '#6b6b8a' }}>Email</label>
          <input className="input" type="email" placeholder="your@email.com"
            value={email} onChange={e => setEmail(e.target.value)} />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: '#6b6b8a' }}>Password</label>
          <input className="input" type="password" placeholder="••••••••"
            value={password} onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleRegister()} />
        </div>

        {error && <p className="error">{error}</p>}

        <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.85rem' }}
          onClick={handleRegister} disabled={loading}>
          {loading ? 'Creating account...' : 'Register'}
        </button>

        <p style={{ textAlign: 'center', marginTop: '1rem', color: '#6b6b8a', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#7c5cfc' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;