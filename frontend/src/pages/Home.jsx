import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div style={{
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,92,252,0.15) 0%, transparent 70%)'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
          borderRadius: '20px',
          padding: '1rem 2rem',
          fontSize: '0.85rem',
          color: '#fff',
          marginBottom: '2rem',
          display: 'inline-block'
        }}>
          ✨ Powered by Google Gemini AI
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: '900',
          lineHeight: '1.1',
          marginBottom: '1.5rem'
        }}>
          Create Stunning eBooks<br/>
          <span style={{
            background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            with AI Magic
          </span>
        </h1>

        <p style={{
          fontSize: '1.2rem',
          color: '#6b6b8a',
          maxWidth: '600px',
          lineHeight: '1.7',
          marginBottom: '2.5rem'
        }}>
          Enter your topic, customize chapters, and let AI write your complete eBook in minutes. No writing skills needed!
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-primary" style={{
            textDecoration: 'none',
            padding: '1rem 2.5rem',
            fontSize: '1.1rem'
          }}>
            🚀 Get Started Free
          </Link>
          <Link to="/login" className="btn btn-outline" style={{
            textDecoration: 'none',
            padding: '1rem 2.5rem',
            fontSize: '1.1rem'
          }}>
            Login
          </Link>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          gap: '3rem',
          marginTop: '4rem',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          {[
            { num: '10+', label: 'Languages' },
            { num: '5', label: 'Writing Styles' },
            { num: '∞', label: 'eBooks' },
            { num: '100%', label: 'Free' }
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '2rem',
                fontWeight: '900',
                background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>{stat.num}</div>
              <div style={{ color: '#6b6b8a', fontSize: '0.9rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ padding: '4rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: '900', marginBottom: '3rem' }}>
          Why BookForge AI? 🤔
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {[
            { icon: '🤖', title: 'AI Powered', desc: 'Google Gemini AI writes high quality content for each chapter automatically.' },
            { icon: '🌍', title: 'Multi-Language', desc: 'Create eBooks in Hindi, English, Urdu, Spanish and many more languages.' },
            { icon: '💾', title: 'Cloud Save', desc: 'All your eBooks are saved in the cloud. Access them anytime, anywhere.' },
            { icon: '⬇️', title: 'Easy Download', desc: 'Download your eBooks as TXT or PDF files with just one click.' },
            { icon: '⚡', title: 'Fast Generation', desc: 'Complete eBook generated in minutes, not hours or days.' },
            { icon: '🎨', title: 'Customizable', desc: 'Choose writing style, word count, chapters and more.' },
          ].map((f, i) => (
            <div key={i} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{f.icon}</div>
              <h3 style={{ marginBottom: '0.5rem' }}>{f.title}</h3>
              <p style={{ color: '#6b6b8a', fontSize: '0.9rem', lineHeight: '1.6' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        background: 'linear-gradient(135deg, rgba(124,92,252,0.1), rgba(252,92,125,0.1))',
        margin: '2rem',
        borderRadius: '24px'
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '1rem' }}>
          Ready to create your first eBook? 📖
        </h2>
        <p style={{ color: '#6b6b8a', marginBottom: '2rem' }}>Join thousands of creators using BookForge AI</p>
        <Link to="/register" className="btn btn-primary" style={{
          textDecoration: 'none',
          padding: '1rem 3rem',
          fontSize: '1.1rem'
        }}>
          Start for Free →
        </Link>
      </div>
    </div>
  );
}

export default Home;