# Tech Watch

A personal tech watch. Every hour, n8n collects articles from about 20 RSS feeds (Hacker News, Lobsters, Simon Willison, Cloudflare Blog, Krebs on Security, …). A local LLM then reads each article, gives it a score for developers, assigns a domain and writes a short summary in French. A small web page lists the results so you can decide what to read in under a minute.

## How it works

```
RSS feeds ──► n8n "Collecte RSS" ──► Postgres (articles)
                                         │
              n8n "Analyse articles" ◄───┘
              (fetch page → Ollama qwen3:14b)
                                         │
                                         ▼
                              Postgres (analyses) ──► Next.js page
```

| Part | Where | What it does |
|---|---|---|
| Postgres 17 | `docker-compose.yml`, `db/init.sql` | Stores feeds, articles and analyses |
| n8n | `docker-compose.yml`, `workflows/` | Collects articles (every hour) and analyzes them (every hour at :30) |
| Ollama | runs on the host | Scores, classifies and summarizes each article with `qwen3:14b` |
| Web | `web/` | Next.js page showing the latest 100 analyses, best score first, filterable by domain |

### Scoring

- **9-10**: exceptional, about 1 article in 20
- **7-8**: very useful
- **4-6**: interesting
- **0-3**: noise

Domains: LLM & agents, Dev & outils, Infra & cloud, Sécurité, Hardware, Business & produit, Autre.

## Requirements

- Docker with Docker Compose
- [Ollama](https://ollama.com) running on the host, with the model pulled: `ollama pull qwen3:14b`
- Node.js 20+ for the web app

## Setup

1. Create `.env` at the root:

   ```env
   POSTGRES_USER=techwatch
   POSTGRES_PASSWORD=change-me
   DATABASE_URL=postgres://techwatch:change-me@localhost:5432/techwatch
   ```

2. Start n8n and Postgres. The `n8n_data` volume is declared external, so create it first on a fresh machine:

   ```bash
   docker volume create n8n_data
   docker compose up -d
   ```

   `db/init.sql` creates the tables and the feed list the first time the Postgres volume is created.

3. Open n8n at <http://localhost:5678>, then import the workflows from `/workflows` in the container:

   ```bash
   docker exec n8n n8n import:workflow --input=/workflows/rss-collect.json
   docker exec n8n n8n import:workflow --input=/workflows/article-analysis.json
   ```

   In n8n, set the Postgres credential (host `postgres`, database `techwatch`) and the Ollama credential (`http://host.docker.internal:11434`), then activate both workflows.

4. Start the web app:

   ```bash
   cd web
   echo "DATABASE_URL=postgres://techwatch:change-me@localhost:5432/techwatch" > .env.local
   npm install
   npm run dev
   ```

   Open <http://localhost:3000>.

## Project layout

```
.
├── db/init.sql          # schema and feed list
├── docker-compose.yml   # n8n + Postgres
├── workflows/           # n8n workflow exports
│   ├── rss-collect.json
│   ├── article-analysis.json
│   └── hacker-news-digest.json   # early prototype, inactive
└── web/                 # Next.js app
    ├── src/app/page.tsx # the whole page
    ├── PRODUCT.md       # product context
    └── DESIGN.md        # design system
```

## Adding a feed

Insert a row in `feeds`, and add it to `db/init.sql` so a fresh setup has it too:

```sql
INSERT INTO feeds (name, url) VALUES ('Example', 'https://example.com/feed.xml');
```

## Deployment

The web app targets Vercel (Hobby plan). The database will move to Neon; n8n and Ollama stay local.
