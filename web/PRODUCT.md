# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The owner (a software developer) and a few developer colleagues. They open the page on a desktop for a quick look (e.g. in the morning), scan, and open two or three links.

## Product Purpose

A personal tech watch. n8n collects articles from about 20 RSS feeds every hour, and a local LLM (Ollama, qwen3:14b) scores each one for developer value, assigns a domain, and writes a short summary. The page exists to triage: spot quickly which articles are worth reading, then open the original. Success means deciding what to read in under a minute.

## Positioning

Curated by a scoring rubric tuned for developers, not by popularity: 9-10 is exceptional (about 1 article in 20), 7-8 very useful, 4-6 interesting, lower is noise.

## Operating Context

Read-only page. Data comes from Postgres (local now, Neon later), refreshed hourly by n8n workflows. Hosting target: Vercel free tier (Hobby). Sources include Hacker News, Lobsters, Simon Willison, Hugging Face, Cloudflare Blog, Krebs on Security, Ars Technica and others (see `../db/init.sql`).

## Capabilities and Constraints

- Each item: score (0-10 integer), domain, title linking to the original, source feed name, publication date, French summary (about 400 characters).
- Fixed domains: LLM & agents, Dev & outils, Infra & cloud, Sécurité, Hardware, Business & produit, Autre.
- Shows the latest 100 analyses, newest first. No filters, pagination, accounts or writes yet.
- UI text in French.

## Evidence on Hand

Real analyses in the database (20 at the time of writing, scores 6 to 9). The only brand asset is the logo (`src/app/icon.svg`, also inlined in the page header); do not invent other imagery.

## Product Principles

- Triage first: score and domain must be readable at a glance, before the summary.
- The original article is the destination; the page sends people there quickly.
- Honest signal: show the LLM's score and summary as they are, without decoration that implies more certainty.
