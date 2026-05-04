import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EbookView() {
  const { id } = useParams();
  const [ebook, setEbook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchEbook();
  }, []);

  const fetchEbook = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/ebook/' + id, {
        headers: { Authorization: 'Bearer ' + token }
      });
      setEbook(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const downloadTxt = () => {
    let txt = ebook.title + '\nby ' + ebook.author + '\n\n';
    ebook.chapters.forEach((ch, i) => {
      txt += 'CHAPTER ' + (i + 1) + ': ' + ch.title + '\n\n' + ch.content + '\n\n';
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
    a.download = ebook.title + '.txt';
    a.click();
  };

  const downloadPDF = () => {
    const printWindow = window.open('', '_blank');
    let html = '<html><head><title>' + ebook.title + '</title>';
    html += '<style>';
    html += 'body { font-family: Georgia, serif; max-width: 800px; margin: 0 auto; padding: 2rem; color: #333; }';
    html += 'h1 { font-size: 2.5rem; text-align: center; margin-bottom: 0.5rem; }';
    html += '.author { text-align: center; color: #666; margin-bottom: 3rem; }';
    html += 'h2 { font-size: 1.5rem; color: #7c5cfc; margin-top: 3rem; border-bottom: 2px solid #7c5cfc; padding-bottom: 0.5rem; }';
    html += 'p { line-height: 1.8; margin-bottom: 1rem; }';
    html += '.cover { background: linear-gradient(135deg, #7c5cfc, #fc5c7d); color: white; padding: 3rem; border-radius: 16px; text-align: center; margin-bottom: 3rem; }';
    html += '.cover h1 { color: white; }';
    html += '</style></head><body>';
    html += '<div class="cover"><h1>' + ebook.title + '</h1><p class="author">by ' + ebook.author + '</p></div>';
    ebook.chapters.forEach((ch, i) => {
      html += '<h2>Chapter ' + (i + 1) + ': ' + ch.title + '</h2>';
      ch.content.split('\n').forEach(para => {
        if (para.trim()) html += '<p>' + para + '</p>';
      });
    });
    html += '</body></html>';
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
  };

  const shareLink = () => {
    const link = window.location.href;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <p style={{ textAlign: 'center', padding: '3rem', color: '#6b6b8a' }}>Loading...</p>;
  if (!ebook) return <p style={{ textAlign: 'center', padding: '3rem', color: '#fc5c7d' }}>eBook not found!</p>;

  return (
    <div style={{ display: 'flex', minHeight: '90vh' }}>

      {/* Sidebar */}
      <div style={{
        width: '260px', minWidth: '260px',
        background: '#111118',
        borderRight: '1px solid #2a2a3a',
        padding: '1.5rem',
        overflowY: 'auto'
      }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: '#7c5cfc' }}>📋 Contents</h3>
        <p style={{ color: '#6b6b8a', fontSize: '0.8rem', marginBottom: '1rem' }}>
          {ebook.chapters.length} chapters
        </p>
        {ebook.chapters.map((ch, i) => (
          <div key={i} onClick={() => setActiveChapter(i)}
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '0.3rem',
              background: activeChapter === i ? 'rgba(124,92,252,0.15)' : 'transparent',
              color: activeChapter === i ? '#7c5cfc' : '#6b6b8a',
              fontSize: '0.85rem',
              borderLeft: activeChapter === i ? '3px solid #7c5cfc' : '3px solid transparent',
              transition: 'all 0.2s'
            }}>
            <span style={{ fontFamily: 'monospace', fontSize: '0.7rem' }}>
              {String(i + 1).padStart(2, '0')}
            </span> {ch.title}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', maxWidth: '800px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
          borderRadius: '16px',
          padding: '2rem',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '2rem', fontWeight: '900', color: '#fff', marginBottom: '0.5rem' }}>
            {ebook.title}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem' }}>
            by {ebook.author}
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn" onClick={downloadTxt}
              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>
              ⬇ TXT
            </button>
            <button className="btn" onClick={downloadPDF}
              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>
              📄 PDF
            </button>
            <button className="btn" onClick={shareLink}
              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>
              {copied ? '✅ Copied!' : '🔗 Share'}
            </button>
            <button className="btn" onClick={() => navigate('/dashboard')}
              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>
              ← Back
            </button>
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem', color: '#7c5cfc' }}>
            Chapter {activeChapter + 1}: {ebook.chapters[activeChapter].title}
          </h2>
          <div style={{ color: '#b0b0c8', lineHeight: '1.9', fontSize: '0.95rem' }}>
            {ebook.chapters[activeChapter].content.split('\n').map((para, i) => (
              para.trim() ? <p key={i} style={{ marginBottom: '1rem' }}>{para}</p> : null
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', alignItems: 'center' }}>
            <button className="btn btn-outline"
              onClick={() => setActiveChapter(Math.max(0, activeChapter - 1))}
              disabled={activeChapter === 0}>
              ← Previous
            </button>
            <span style={{ color: '#6b6b8a' }}>
              {activeChapter + 1} / {ebook.chapters.length}
            </span>
            <button className="btn btn-primary"
              onClick={() => setActiveChapter(Math.min(ebook.chapters.length - 1, activeChapter + 1))}
              disabled={activeChapter === ebook.chapters.length - 1}>
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EbookView;