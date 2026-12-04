# Dar Al-Sunnah: Hadith and Fiqh book catalog

Category: Content website · Astro static site, Arabic RTL.

## What it is
An Arabic catalog of hadith and fiqh books. Each book page has a short summary built from a linked Wikipedia article, the author, the section, and a madhhab note where the book is tied to a school of jurisprudence. The site shows no hadith text and no full text of any book. Review is automated against the source text, and the About page says so.

## Implementation
- 9 books published: Riyad as-Salihin, Bulugh al-Maram, Al-Muwatta, Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud, Jami at-Tirmidhi, Sunan an-Nasai, Sunan Ibn Majah.
- Publish rules in code and tests (13 tests): a book needs a reviewer label, and a book with a madhhab dispute needs a madhhab note.
- Section pages, book pages, sitemap, Docker, CI with a container smoke test.
- Hosting: Vercel (root directory `websites`). GitHub Pages is not used.

## Run locally
```
cd websites && npm ci && npm run dev
docker compose up --build
```

## Future development
- More books across the 10 sections, each from a verifiable source.
- Search page with section filters.
- Human review of every summary by a qualified reviewer.
- Real ad accounts once approved.
