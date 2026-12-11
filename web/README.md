# Web

The Tech Watch page. See the [root README](../README.md) for the whole project.

## Run locally

Postgres must be running (`docker compose up -d` at the root).

```bash
echo "DATABASE_URL=postgres://<user>:<password>@localhost:5432/techwatch" > .env.local
npm install
npm run dev
```

Open <http://localhost:3000>.

## Other commands

```bash
npm run build   # production build
npm run lint    # ESLint
```
