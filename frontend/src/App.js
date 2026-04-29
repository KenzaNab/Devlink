import React, { useState } from 'react';
import axios from 'axios';

const s = {
  page: { minHeight: '100vh', background: '#0d1117', color: '#c9d1d9', fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif' },
  hero: { background: '#161b22', borderBottom: '1px solid #30363d', padding: '3rem 2rem', textAlign: 'center' },
  h1: { fontSize: 32, fontWeight: 700, color: '#58a6ff', marginBottom: 8 },
  sub: { color: '#8b949e', fontSize: 16, marginBottom: 24 },
  searchRow: { display: 'flex', justifyContent: 'center', gap: 8 },
  input: { padding: '10px 16px', borderRadius: 8, border: '1px solid #30363d', background: '#0d1117', color: '#c9d1d9', fontSize: 15, width: 280, outline: 'none' },
  btn: { padding: '10px 20px', background: '#238636', color: '#fff', border: 'none', borderRadius: 8, fontSize: 15, cursor: 'pointer', fontWeight: 600 },
  content: { maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' },
  profileCard: { background: '#161b22', border: '1px solid #30363d', borderRadius: 12, padding: '1.5rem', display: 'flex', gap: 24, marginBottom: 32, alignItems: 'flex-start' },
  avatar: { width: 80, height: 80, borderRadius: '50%' },
  name: { fontSize: 22, fontWeight: 700, color: '#e6edf3' },
  login: { color: '#8b949e', fontSize: 15, marginBottom: 8 },
  bio: { color: '#c9d1d9', fontSize: 14, marginBottom: 12 },
  statsRow: { display: 'flex', gap: 20 },
  stat: { fontSize: 13, color: '#8b949e' },
  statNum: { color: '#e6edf3', fontWeight: 600 },
  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 18, fontWeight: 600, color: '#e6edf3', marginBottom: 16, borderBottom: '1px solid #30363d', paddingBottom: 8 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 16 },
  repoCard: { background: '#161b22', border: '1px solid #30363d', borderRadius: 8, padding: '1rem', display: 'flex', flexDirection: 'column', gap: 8 },
  repoName: { color: '#58a6ff', fontWeight: 600, fontSize: 15, textDecoration: 'none' },
  repoDesc: { color: '#8b949e', fontSize: 13, lineHeight: 1.5, flexGrow: 1 },
  repoMeta: { display: 'flex', gap: 12, fontSize: 12, color: '#8b949e' },
  langDot: (lang) => ({ width: 10, height: 10, borderRadius: '50%', background: langColor(lang), display: 'inline-block', marginRight: 4 }),
  langBadge: { background: '#21262d', border: '1px solid #30363d', borderRadius: 20, padding: '4px 12px', fontSize: 12, color: '#c9d1d9', display: 'inline-block' },
  error: { color: '#f85149', background: '#21262d', border: '1px solid #f85149', borderRadius: 8, padding: '1rem', marginTop: 16 }
};

const langColors = { JavaScript:'#f1e05a', TypeScript:'#3178c6', Python:'#3572A5', Java:'#b07219', 'C#':'#178600', PHP:'#4F5D95', CSS:'#563d7c', HTML:'#e34c26', Ruby:'#701516', Go:'#00ADD8', Rust:'#dea584', Groovy:'#e69f56' };
const langColor = (lang) => langColors[lang] || '#8b949e';

export default function App() {
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const search = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    setLoading(true); setError(''); setProfile(null);
    try {
      const { data } = await axios.get(`/api/github/${username.trim()}`);
      setProfile(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load profile.');
    } finally { setLoading(false); }
  };

  return (
    <div style={s.page}>
      <div style={s.hero}>
        <h1 style={s.h1}>DevLink</h1>
        <p style={s.sub}>Explore any GitHub developer's portfolio</p>
        <form style={s.searchRow} onSubmit={search}>
          <input style={s.input} value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter GitHub username..." />
          <button style={s.btn} type="submit">{loading ? 'Loading...' : 'Search'}</button>
        </form>
        {error && <div style={{ ...s.error, maxWidth: 500, margin: '16px auto 0' }}>{error}</div>}
      </div>
      {profile && (
        <div style={s.content}>
          <div style={s.profileCard}>
            <img src={profile.avatar_url} alt={profile.login} style={s.avatar} />
            <div>
              <p style={s.name}>{profile.name || profile.login}</p>
              <p style={s.login}>@{profile.login}</p>
              {profile.bio && <p style={s.bio}>{profile.bio}</p>}
              {profile.location && <p style={{ ...s.bio, color: '#8b949e' }}>📍 {profile.location}</p>}
              <div style={s.statsRow}>
                <span style={s.stat}><span style={s.statNum}>{profile.public_repos}</span> repos</span>
                <span style={s.stat}><span style={s.statNum}>{profile.followers}</span> followers</span>
              </div>
            </div>
          </div>
          {profile.languages.length > 0 && (
            <div style={s.section}>
              <h2 style={s.sectionTitle}>Languages</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {profile.languages.map(lang => (
                  <span key={lang} style={s.langBadge}>
                    <span style={s.langDot(lang)} />{lang}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div style={s.section}>
            <h2 style={s.sectionTitle}>Recent Repositories</h2>
            <div style={s.grid}>
              {profile.repos.map(repo => (
                <div key={repo.id} style={s.repoCard}>
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" style={s.repoName}>{repo.name}</a>
                  <p style={s.repoDesc}>{repo.description || 'No description'}</p>
                  <div style={s.repoMeta}>
                    {repo.language && <span><span style={s.langDot(repo.language)} />{repo.language}</span>}
                    <span>★ {repo.stargazers_count}</span>
                    <span>⑂ {repo.forks_count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
