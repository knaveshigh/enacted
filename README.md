# Enacted

Laws that actually passed, from Congress to your city council. Zero trust: no accounts, and everything personal
(follows, mutes, hidden laws, alert choices, recent searches) stays in the reader's browser.

```
app/        Next.js 16 site (static export). Pages are generated from the mockup templates.
supabase/   Postgres schema, views, scheduled jobs and the edge functions that import and publish laws.
mockup/     The design templates (src/) and the built mockup pages (project/) the app is generated from.
```

## How data flows

1. Scheduled jobs (pg_cron) call the import functions: `ingest-federal` (Congress.gov), `ingest-states`
   (Open States / Plural, needs a key) and `ingest-legistar` (city and county councils on Legistar).
2. Imports keep only laws that became final and write them to `law`, with the raw payload in `source_record`.
3. `publish-bundles` writes public JSON files to the `bundles` storage bucket: `index.json`, `federal.json`,
   `state-<code>.json`. They are identical for every reader.
4. The app downloads those files and builds each reader's feed in the browser from what they follow.
5. `feed?place=<slug>&format=rss|ics` serves one public RSS or calendar feed per place.

## Run the app

```
cd app
npm install
cp .env.example .env.local     # points at the live bundles
npm run dev                    # http://localhost:3000
npm run build                  # static site in app/out
```

Deploy `app/` to Vercel (framework: Next.js) or any static host serving `app/out`.

## Change a page

Edit the template in `mockup/src/<Page>.tpl.html`, then:

```
python3 mockup/src/build.py        # rebuilds mockup/project/*.dc.html
cd app && npm run gen              # regenerates app/components/*.jsx
```

## Supabase

Project `Enacted` (ref `wyyuexutrypxqyrgigbl`). Migrations in `supabase/migrations` are already applied there.
Secrets to add under Edge Functions > Secrets: `CONGRESS_API_KEY`, `OPENSTATES_API_KEY`, and
`LEGISTAR_TOKEN_<CLIENT>` for any council portal that requires a token. See `supabase/seed.md` to rebuild
the database from scratch.
