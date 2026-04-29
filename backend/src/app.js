require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const axios = require('axios');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
app.use(morgan('dev'));
app.use('/api/', rateLimit({ windowMs: 15*60*1000, max: 60 }));

const gh = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Authorization: process.env.GITHUB_TOKEN ? `Bearer ${process.env.GITHUB_TOKEN}` : undefined,
    Accept: 'application/vnd.github.v3+json'
  }
});

app.get('/api/github/:username', async (req, res, next) => {
  try {
    const { username } = req.params;
    const [userRes, reposRes] = await Promise.all([
      gh.get(`/users/${username}`),
      gh.get(`/users/${username}/repos?sort=updated&per_page=10`)
    ]);
    const user = userRes.data;
    const repos = reposRes.data.map(r => ({
      id: r.id, name: r.name, description: r.description,
      html_url: r.html_url, language: r.language,
      stargazers_count: r.stargazers_count, forks_count: r.forks_count,
      updated_at: r.updated_at, topics: r.topics
    }));
    const languages = [...new Set(repos.map(r => r.language).filter(Boolean))];
    res.json({
      name: user.name, login: user.login, bio: user.bio,
      avatar_url: user.avatar_url, location: user.location,
      public_repos: user.public_repos, followers: user.followers,
      html_url: user.html_url, repos, languages
    });
  } catch (err) {
    if (err.response?.status === 404) return res.status(404).json({ error: 'GitHub user not found.' });
    next(err);
  }
});

app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'DevLink' }));
app.use((err, req, res, next) => res.status(500).json({ error: err.message }));
app.listen(PORT, () => console.log(`DevLink API on http://localhost:${PORT}`));
module.exports = app;
