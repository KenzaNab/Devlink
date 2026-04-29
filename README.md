# DevLink — Developer Portfolio Explorer

Search any GitHub username and instantly see their profile, repositories, languages, and stats.

> React · Node.js · Express · GitHub REST API

## Features
- Search any GitHub user by username
- View avatar, bio, location, followers, repo count
- Language breakdown across all repos
- 10 most recent repositories with stars, forks, language
- Direct links to each repository
- Rate-limited API proxy (protects GitHub token)

## Quick start

```bash
# Backend
cd backend
copy .env.example .env   # add GITHUB_TOKEN (optional but recommended)
npm install && npm run dev

# Frontend
cd frontend
npm install && npm start
```

Frontend: http://localhost:3000

## License
MIT — Kenza Nabaghi
