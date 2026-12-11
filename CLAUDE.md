# Tech Watch

A personal tech watch for a developer and a few colleagues. n8n collects articles from about 20 RSS feeds every hour, a local LLM scores and summarizes them, and a small Next.js page lists them for quick triage. See `README.md` for setup and `web/PRODUCT.md` for product intent.

## Architecture

- `docker-compose.yml`: n8n (port 5678) and Postgres 17 (`techwatch` database, bound to `127.0.0.1:5432`). The `n8n_data` volume is external and holds workflows, credentials and the encryption key.
- `db/init.sql`: schema (`feeds`, `articles`, `analyses`) and the seed list of feeds. Runs only when the Postgres volume is created.
- `workflows/`: n8n workflow exports, mounted in the container at `/workflows`.
  - `rss-collect.json`: hourly, reads every feed and stores new articles.
  - `article-analysis.json`: hourly at :30, fetches each pending article, has Ollama (`qwen3:14b`, on the host via `host.docker.internal`) return a score, a domain and a French summary, and saves it to `analyses`.
  - `hacker-news-digest.json`: early inactive prototype (HN digest sent to Telegram).
- `web/`: Next.js 16 app (App Router, React 19, Tailwind 4, shadcn/Base UI). A single server-rendered page, `web/src/app/page.tsx`, queries Postgres with `pg` and shows the latest 100 analyses, filterable by domain. Read-only. Target hosting: Vercel (Hobby), with Neon as the future database.
- `web/PRODUCT.md`, `web/DESIGN.md`: product and design context used by the `impeccable` skill.

## Domain rules

- Score is an integer from 0 to 10: 9-10 exceptional (about 1 article in 20), 7-8 very useful, 4-6 interesting, lower is noise.
- Domains are a fixed list, enforced by a `CHECK` constraint in `db/init.sql`: `LLM & agents`, `Dev & outils`, `Infra & cloud`, `Sécurité`, `Hardware`, `Business & produit`, `Autre`. Changing it means updating the constraint, the analysis prompt and the `domains` list in `page.tsx` together.
- The database constraints are the guard against malformed LLM output.

## Working on the web app

- Before writing Next.js code, read `web/AGENTS.md`: this Next.js version differs from what you may know.
- Commands, from `web/`: `npm run dev`, `npm run build`, `npm run lint`.
- `DATABASE_URL` comes from `web/.env.local`. Never commit `.env` or `.env.local`.

## Language

- Code and comments in English: names, comments, `/** */` doc comments, log and error messages.
- UI text shown to the user is in French, and so are the LLM summaries and domain names.
- Docs (`README.md`, `CLAUDE.md`, `web/*.md`) are in English.

## Code style

- Follow the conventions already in the project (naming, structure, idioms).
- Make the smallest change that satisfies the request. Don't touch surrounding code.
- Boring and obvious over clever. If it needs explaining, it's too complex.
- Clear, short names: `article`, `feed`, not `articleDataManagerInstance`.
- Inline first. Only abstract (helper, class, interface) once there are 3+ real call sites.
- No features, options, or configuration that weren't asked for.
- No try/catch, fallbacks, or defensive checks unless the data is truly external (network, user input).
- Prefer short functions and linear flow: early returns over nested ifs.
- Comments only to explain a non-obvious *why*. Never restate what the code does.
- No comments like `// Added function X` or `// Changed for Y`.
- Delete code your change makes obsolete. Don't leave dead code behind.

## How to work with me

- If a change needs more than ~30 lines or a new file, propose a plan first.
- Assumptions: list the assumptions you make. If a request is ambiguous, give the possible interpretations and ask which one is right instead of picking for me.
- Confusion: if something is unclear or looks contradictory, say so explicitly. Don't hide it.
- Trade-offs: present two or three options with their trade-offs. If one approach is simpler, say so.
