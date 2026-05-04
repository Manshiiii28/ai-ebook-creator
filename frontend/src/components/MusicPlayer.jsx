import { useState, useRef } from 'react';

function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [song, setSong] = useState(null);
  const [songName, setSongName] = useState('');
  const [show, setShow] = useState(false);
  const audioRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setSong(url);
    setSongName(file.name);
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.play();
      setPlaying(true);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current || !song) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  const handleVolume = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) audioRef.current.volume = val;
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <audio ref={audioRef} loop />

      {/* 🎵 Icon Button */}
      <button
        onClick={() => setShow(!show)}
        style={{
          background: show ? 'rgba(124,92,252,0.2)' : 'rgba(124,92,252,0.1)',
          border: '1px solid rgba(124,92,252,0.3)',
          borderRadius: '8px',
          padding: '0.5rem 0.75rem',
          cursor: 'pointer',
          fontSize: '1rem',
          color: '#e8e8f0',
          position: 'relative'
        }}
      >
        🎵
        {playing && (
          <span style={{
            position: 'absolute', top: '-4px', right: '-4px',
            width: '8px', height: '8px',
            background: '#4ade80',
            borderRadius: '50%',
            display: 'block'
          }} />
        )}
      </button>

      {/* Popup Player */}
      {show && (
        <div style={{
          position: 'absolute',
          top: '110%',
          right: 0,
          background: '#16161f',
          border: '1px solid #2a2a3a',
          borderRadius: '16px',
          padding: '1rem 1.25rem',
          zIndex: 999,
          minWidth: '240px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '1.2rem' }}>🎵</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '0.8rem', fontWeight: '600', color: '#e8e8f0', marginBottom: '0.1rem' }}>
                Music Player
              </p>
              <p style={{ fontSize: '0.7rem', color: '#6b6b8a' }}>
                {songName ? songName.slice(0, 20) + '...' : 'No music selected'}
              </p>
            </div>
            <button onClick={() => setShow(false)}
              style={{ background: 'none', border: 'none', color: '#6b6b8a', cursor: 'pointer', fontSize: '1rem' }}>
              ✕
            </button>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <label style={{
              flex: 1, textAlign: 'center',
              padding: '0.4rem',
              background: 'rgba(124,92,252,0.1)',
              border: '1px solid rgba(124,92,252,0.3)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.78rem',
              color: '#7c5cfc'
            }}>
              📁 Upload
              <input type="file" accept="audio/*" onChange={handleFile} style={{ display: 'none' }} />
            </label>

            <button onClick={togglePlay} style={{
              flex: 1,
              padding: '0.4rem',
              background: song ? 'linear-gradient(135deg, #7c5cfc, #fc5c7d)' : '#2a2a3a',
              border: 'none',
              borderRadius: '8px',
              cursor: song ? 'pointer' : 'not-allowed',
              fontSize: '1rem',
              color: '#fff'
            }}>
              {playing ? '⏸' : '▶️'}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem' }}>🔈</span>
            <input type="range" min="0" max="1" step="0.1"
              value={volume} onChange={handleVolume}
              style={{ flex: 1, accentColor: '#7c5cfc' }} />
            <span style={{ fontSize: '0.8rem' }}>🔊</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default MusicPlayer;