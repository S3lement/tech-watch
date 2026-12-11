import { Pool } from "pg";

// Analyses change hourly and the page is tiny: render on each request.
export const instant = false;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

type Analysis = {
  id: number;
  title: string;
  link: string;
  published_at: Date | null;
  analyzed_at: Date;
  feed: string;
  score: number;
  domain: string;
  summary: string;
};

// Same order as the CHECK constraint in db/init.sql, so each domain keeps its place in the map.
const domains = [
  { name: "LLM & agents", id: "llm", color: "bg-domain-llm" },
  { name: "Dev & outils", id: "dev", color: "bg-domain-dev" },
  { name: "Infra & cloud", id: "infra", color: "bg-domain-infra" },
  { name: "Sécurité", id: "securite", color: "bg-domain-securite" },
  { name: "Hardware", id: "hardware", color: "bg-domain-hardware" },
  { name: "Business & produit", id: "business", color: "bg-domain-business" },
  { name: "Autre", id: "autre", color: "bg-domain-autre" },
];

// Vercel runs in UTC; the readers are in France.
const timeZone = "Europe/Paris";

function formatDate(date: Date) {
  return date.toLocaleString("fr-FR", { timeZone, day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).replace(" ", " à ");
}

function plural(count: number) {
  return `${count} article${count > 1 ? "s" : ""}`;
}

export default async function Home({ searchParams }: PageProps<"/">) {
  const { domaine } = await searchParams;
  const { rows } = await pool.query<Analysis>(`
    SELECT a.id, a.title, a.link, a.published_at, an.analyzed_at, f.name AS feed,
           an.score, an.domain, an.summary
    FROM analyses an
    JOIN articles a ON a.id = an.article_id
    JOIN feeds f ON f.id = a.feed_id
    ORDER BY a.published_at DESC NULLS LAST
    LIMIT 100
  `);

  const active = domains.find((domain) => domain.id === domaine);
  // Best score first; the stable sort keeps newest first among equal scores.
  const items = rows.filter((row) => !active || row.domain === active.name).sort((a, b) => b.score - a.score);
  const filters = [
    { name: "Tous", id: undefined, color: "bg-foreground", count: rows.length },
    ...domains.map((domain) => ({ ...domain, count: rows.filter((row) => row.domain === domain.name).length })),
  ];
  const updatedAt = rows.length ? new Date(Math.max(...rows.map((row) => row.analyzed_at.getTime()))) : null;

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-8 md:px-10 md:py-10">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight">Tech Watch</h1>
        {updatedAt && (
          <p className="text-muted-foreground">
            Mis à jour le{" "}
            {updatedAt.toLocaleString("fr-FR", { timeZone, weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}
          </p>
        )}
      </header>

      <nav aria-label="Domaines" className="mt-6 grid grid-cols-2 gap-px border bg-border sm:grid-cols-4 lg:grid-cols-8">
        {filters.map((filter) => {
          const current = filter.id === active?.id;
          const content = (
            <>
              <span className={`h-1.5 rounded-xs ${filter.count ? filter.color : "bg-border"}`} />
              <span className="font-bold leading-tight">{filter.name}</span>
              <span className={`text-sm ${current ? "text-foreground" : "text-muted-foreground"}`}>
                {filter.count ? plural(filter.count) : "Rien"}
              </span>
            </>
          );
          const className = `grid content-start gap-2 p-3.5 ${current ? "bg-card shadow-[inset_0_-2px_0_var(--foreground)]" : "bg-muted/60"}`;
          return filter.count ? (
            <a
              key={filter.name}
              href={filter.id ? `/?domaine=${filter.id}` : "/"}
              aria-current={current ? "page" : undefined}
              className={`${className} transition-colors duration-150 hover:bg-card`}
            >
              {content}
            </a>
          ) : (
            <div key={filter.name} className={className}>
              {content}
            </div>
          );
        })}
      </nav>

      {rows.length === 0 && (
        <p className="mt-12 text-muted-foreground">
          Aucun article analysé pour le moment. Le workflow d&apos;analyse passe toutes les heures.
        </p>
      )}

      <ul className="mt-6">
        {items.map((item) => {
          const low = item.score <= 5;
          const domain = domains.find((d) => d.name === item.domain);
          return (
            <li
              key={item.id}
              className={`grid grid-cols-[3rem_1fr] gap-x-4 border-b py-4 md:grid-cols-[4rem_1fr] md:gap-x-6 ${low ? "text-muted-foreground" : ""}`}
            >
              <span className={`self-start text-2xl leading-none tabular-nums ${item.score >= 7 ? "font-extrabold" : "font-medium"}`}>
                {item.score}
                <span className="sr-only"> sur 10</span>
              </span>
              <div>
                <p className="flex items-center gap-1.5 text-sm font-medium">
                  <span className={`size-2.5 rounded-xs ${domain!.color} ${low ? "opacity-50" : ""}`} />
                  {item.domain}
                </p>
                <h2 className="mt-1 text-[1.0625rem] leading-snug font-bold">
                  <a href={item.link} target="_blank" rel="noreferrer" className="underline-offset-3 hover:underline">
                    {item.title}
                  </a>
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  <span className="font-medium">{item.feed}</span>
                  {item.published_at && ` · publié le ${formatDate(item.published_at)}`}
                  {` · analysé le ${formatDate(item.analyzed_at)}`}
                </p>
                <p className={`mt-1.5 line-clamp-2 max-w-[74ch] ${low ? "" : "text-foreground/85"}`}>{item.summary}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
