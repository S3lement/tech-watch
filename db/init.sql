CREATE TABLE feeds (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT UNIQUE NOT NULL
);

CREATE TABLE articles (
  id SERIAL PRIMARY KEY,
  feed_id INT NOT NULL REFERENCES feeds(id),
  link TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  published_at TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ DEFAULT now()
);

-- Constraints guard against malformed LLM output.
CREATE TABLE analyses (
  article_id INT PRIMARY KEY REFERENCES articles(id),
  score INT NOT NULL CHECK (score BETWEEN 0 AND 10),
  domain TEXT NOT NULL CHECK (domain IN (
    'LLM & agents', 'Dev & outils', 'Infra & cloud', 'Sécurité',
    'Hardware', 'Business & produit', 'Autre'
  )),
  summary TEXT NOT NULL,
  analyzed_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO feeds (name, url) VALUES
  ('Hacker News (100+ points)', 'https://hnrss.org/frontpage?points=100'),
  ('Lobsters', 'https://lobste.rs/rss'),
  ('Simon Willison', 'https://simonwillison.net/atom/everything/'),
  ('Hugging Face', 'https://huggingface.co/blog/feed.xml'),
  ('Latent Space', 'https://www.latent.space/feed'),
  ('Interconnects', 'https://www.interconnects.ai/feed'),
  ('OpenAI', 'https://openai.com/news/rss.xml'),
  ('Google AI', 'https://blog.google/technology/ai/rss/'),
  ('GitHub Blog', 'https://github.blog/feed/'),
  ('Martin Fowler', 'https://martinfowler.com/feed.atom'),
  ('Julia Evans', 'https://jvns.ca/atom.xml'),
  ('InfoQ', 'https://feed.infoq.com/'),
  ('Cloudflare Blog', 'https://blog.cloudflare.com/rss/'),
  ('Kubernetes Blog', 'https://kubernetes.io/feed.xml'),
  ('Krebs on Security', 'https://krebsonsecurity.com/feed/'),
  ('BleepingComputer', 'https://www.bleepingcomputer.com/feed/'),
  ('Chips and Cheese', 'https://chipsandcheese.com/feed/'),
  ('Ars Technica', 'https://feeds.arstechnica.com/arstechnica/index'),
  ('The Register', 'https://www.theregister.com/headlines.atom'),
  ('TechCrunch', 'https://techcrunch.com/feed/');
