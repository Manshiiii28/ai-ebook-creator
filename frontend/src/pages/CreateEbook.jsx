import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProgressBar from '../components/ProgressBar';
import Confetti from '../components/Confetti';

function CreateEbook() {
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [author, setAuthor] = useState('');
  const [language, setLanguage] = useState('English');
  const [style, setStyle] = useState('educational and informative');
  const [wordCount, setWordCount] = useState('600');
  const [chapters, setChapters] = useState(['Introduction', 'Chapter 1', 'Chapter 2', 'Conclusion']);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentChapter, setCurrentChapter] = useState('');
  const [confetti, setConfetti] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const addChapter = () => setChapters([...chapters, '']);
  const updateChapter = (i, val) => {
    const updated = [...chapters];
    updated[i] = val;
    setChapters(updated);
  };
  const removeChapter = (i) => setChapters(chapters.filter((_, idx) => idx !== i));

  const generate = async () => {
    if (!title || !topic) { setError('Enter title and topic!'); return; }
    setLoading(true);
    setError('');
    setProgress(0);

    try {
      // Simulate progress
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= chapters.length - 1) {
            clearInterval(interval);
            return prev;
          }
          setCurrentChapter(chapters[prev + 1]);
          return prev + 1;
        });
      }, 2000);

      const res = await axios.post('http://localhost:5000/api/ebook/generate',
        { title, topic, author, language, style, wordCount, chapters },
        { headers: { Authorization: 'Bearer ' + token } }
      );

      clearInterval(interval);
      setProgress(chapters.length);
      setConfetti(true);

      setTimeout(() => {
        navigate('/ebook/' + res.data._id);
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'Generation failed');
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
      <Confetti active={confetti} />

      <h1 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '0.5rem' }}>Create eBook ✨</h1>
      <p style={{ color: '#6b6b8a', marginBottom: '2rem' }}>Fill in the details and let AI write your eBook!</p>

      {loading && (
        <ProgressBar
          progress={progress}
          total={chapters.length}
          currentChapter={currentChapter}
        />
      )}

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>📚 Book Details</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', color: '#6b6b8a', fontSize: '0.85rem' }}>Title</label>
            <input className="input" placeholder="Book title..." value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', color: '#6b6b8a', fontSize: '0.85rem' }}>Author</label>
            <input className="input" placeholder="Your name..." value={author} onChange={e => setAuthor(e.target.value)} />
          </div>
          <div style={{ gridColumn: '1/-1' }}>
            <label style={{ display: 'block', marginBottom: '0.4rem', color: '#6b6b8a', fontSize: '0.85rem' }}>Topic</label>
            <textarea className="input" placeholder="What is this book about..." value={topic}
              onChange={e => setTopic(e.target.value)} style={{ minHeight: '80px', resize: 'vertical' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', color: '#6b6b8a', fontSize: '0.85rem' }}>Language</label>
            <select className="input" value={language} onChange={e => setLanguage(e.target.value)}>
              <option>English</option>
              <option>Hindi</option>
              <option>Urdu</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
              <option>Arabic</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', color: '#6b6b8a', fontSize: '0.85rem' }}>Style</label>
            <select className="input" value={style} onChange={e => setStyle(e.target.value)}>
              <option value="educational and informative">Educational</option>
              <option value="conversational and engaging">Conversational</option>
              <option value="professional and formal">Professional</option>
              <option value="step-by-step tutorial">Tutorial</option>
              <option value="motivational and inspiring">Motivational</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', color: '#6b6b8a', fontSize: '0.85rem' }}>Words per Chapter</label>
            <select className="input" value={wordCount} onChange={e => setWordCount(e.target.value)}>
              <option value="300">Short (~300)</option>
              <option value="600">Medium (~600)</option>
              <option value="1000">Long (~1000)</option>
              <option value="1500">Detailed (~1500)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>📋 Chapters</h3>
        {chapters.map((ch, i) => (
          <div key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ color: '#7c5cfc', fontFamily: 'monospace', fontSize: '0.8rem', paddingTop: '0.8rem', minWidth: '24px' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <input className="input" placeholder="Chapter title..." value={ch}
              onChange={e => updateChapter(i, e.target.value)} />
            <button onClick={() => removeChapter(i)}
              style={{ background: 'none', border: 'none', color: '#fc5c7d', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
          </div>
        ))}
        <button className="btn btn-outline" onClick={addChapter}
          style={{ marginTop: '0.5rem', width: '100%' }}>
          + Add Chapter
        </button>
      </div>

      {error && <p className="error" style={{ marginBottom: '1rem' }}>{error}</p>}

      <button className="btn btn-primary" onClick={generate} disabled={loading}
        style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}>
        {loading ? '✨ Generating eBook...' : '✨ Generate My eBook'}
      </button>
    </div>
  );
}

export default CreateEbook;