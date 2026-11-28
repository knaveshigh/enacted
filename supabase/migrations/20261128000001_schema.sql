-- Enacted: public law data only. No user tables: personal data never reaches the server.
create extension if not exists postgis with schema extensions;
create extension if not exists pg_trgm with schema extensions;

create type public.level_t as enum ('nation', 'state', 'county', 'city');

-- Places that make laws, keyed by Open Civic Data division IDs.
create table public.jurisdiction (
  id bigint generated always as identity primary key,
  ocd_id text not null unique,
  slug text not null unique,               -- short key used by the app: us, ga, ga-dekalb-county, ga-decatur
  name text not null,
  short_name text,
  level public.level_t not null,
  state_code text,
  census_geoid text,
  geom extensions.geography(MultiPolygon, 4326),
  created_at timestamptz not null default now()
);
create index jurisdiction_level_state_idx on public.jurisdiction (level, state_code);
create index jurisdiction_geom_idx on public.jurisdiction using gist (geom);

-- A city can sit in more than one county, so parents are many-to-many.
create table public.jurisdiction_parent (
  child_id bigint not null references public.jurisdiction (id) on delete cascade,
  parent_id bigint not null references public.jurisdiction (id) on delete cascade,
  primary key (child_id, parent_id)
);
create index jurisdiction_parent_parent_idx on public.jurisdiction_parent (parent_id);

create table public.topic (
  id smallint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  parent_id smallint references public.topic (id)
);

create table public.law (
  id bigint generated always as identity primary key,
  jurisdiction_id bigint not null references public.jurisdiction (id),
  identifier text not null,                 -- Pub. L. 119-21, HB 214, Ord. 2026-31
  bill_identifier text,                     -- H.R. 4412 when the law number differs from the bill number
  source text not null,                     -- congress, openstates, legistar, manual
  source_key text not null,
  title text not null,
  summary text,
  summary_source text check (summary_source in ('official', 'drafted', 'editor')),
  summary_reviewed boolean not null default false,
  status text not null default 'passed' check (status in ('passed', 'blocked', 'amended', 'repealed')),
  passed_on date,
  signed_on date,
  effective_on date,
  effective_checked boolean not null default false,
  session text,
  official_url text,
  text_url text,
  needs_review boolean not null default true,
  fts tsvector generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(identifier, '') || ' ' || coalesce(bill_identifier, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(summary, '')), 'B')
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (source, source_key)
);
create index law_jurisdiction_idx on public.law (jurisdiction_id, passed_on desc);
create index law_effective_idx on public.law (effective_on);
create index law_fts_idx on public.law using gin (fts);
create index law_title_trgm_idx on public.law using gin (title extensions.gin_trgm_ops);

create table public.law_topic (
  law_id bigint not null references public.law (id) on delete cascade,
  topic_id smallint not null references public.topic (id),
  is_primary boolean not null default false,
  primary key (law_id, topic_id)
);
create index law_topic_topic_idx on public.law_topic (topic_id);

create table public.action (
  id bigint generated always as identity primary key,
  law_id bigint not null references public.law (id) on delete cascade,
  date date not null,
  actor text,
  description text not null,
  kind text,
  unique (law_id, date, description)
);

create table public.vote (
  id bigint generated always as identity primary key,
  law_id bigint not null references public.law (id) on delete cascade,
  chamber text,
  yes int, no int, absent int,
  date date
);

create table public.person (
  id bigint generated always as identity primary key,
  name text not null,
  office text,
  jurisdiction_id bigint references public.jurisdiction (id),
  external_id text unique
);

create table public.law_sponsor (
  law_id bigint not null references public.law (id) on delete cascade,
  person_id bigint not null references public.person (id) on delete cascade,
  sponsor_type text,
  primary key (law_id, person_id)
);

create table public.outlet (
  id bigint generated always as identity primary key,
  name text not null,
  url text not null unique,
  scope text not null check (scope in ('local', 'state', 'national'))
);

create table public.article (
  id bigint generated always as identity primary key,
  url text not null unique,
  headline text not null,
  published_at timestamptz,
  outlet_id bigint references public.outlet (id)
);

create table public.law_article (
  law_id bigint not null references public.law (id) on delete cascade,
  article_id bigint not null references public.article (id) on delete cascade,
  confidence numeric(3, 2) not null default 0,
  reviewed boolean not null default false,
  primary key (law_id, article_id)
);

create table public.status_event (
  id bigint generated always as identity primary key,
  law_id bigint not null references public.law (id) on delete cascade,
  status text not null,
  date date not null,
  note text,
  source_url text
);

-- Raw payloads, kept for an audit trail of every field. Not exposed to the public API.
create table public.source_record (
  id bigint generated always as identity primary key,
  source text not null,
  external_id text not null,
  law_id bigint references public.law (id) on delete set null,
  raw_json jsonb not null,
  fetched_at timestamptz not null default now(),
  unique (source, external_id)
);

-- Operations tables (service role only).
create table public.ingest_run (
  id bigint generated always as identity primary key,
  source text not null,
  mode text,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  ok boolean,
  fetched int default 0,
  upserted int default 0,
  error text,
  meta jsonb
);

create table public.legistar_client (
  client text primary key,                  -- the subdomain of <client>.legistar.com
  jurisdiction_id bigint references public.jurisdiction (id),
  enabled boolean not null default false,
  needs_token boolean,
  last_probe_at timestamptz,
  last_probe_status int,
  last_probe_note text,
  last_synced_at timestamptz
);

create table public.app_setting (
  key text primary key,
  value text not null
);

-- updated_at
create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger law_touch before update on public.law for each row execute function public.touch_updated_at();

-- Row level security: the public can read published content and nothing else.
alter table public.jurisdiction enable row level security;
alter table public.jurisdiction_parent enable row level security;
alter table public.topic enable row level security;
alter table public.law enable row level security;
alter table public.law_topic enable row level security;
alter table public.action enable row level security;
alter table public.vote enable row level security;
alter table public.person enable row level security;
alter table public.law_sponsor enable row level security;
alter table public.outlet enable row level security;
alter table public.article enable row level security;
alter table public.law_article enable row level security;
alter table public.status_event enable row level security;
alter table public.source_record enable row level security;
alter table public.ingest_run enable row level security;
alter table public.legistar_client enable row level security;
alter table public.app_setting enable row level security;

create policy "public read" on public.jurisdiction for select to anon, authenticated using (true);
create policy "public read" on public.jurisdiction_parent for select to anon, authenticated using (true);
create policy "public read" on public.topic for select to anon, authenticated using (true);
create policy "public read" on public.law for select to anon, authenticated using (true);
create policy "public read" on public.law_topic for select to anon, authenticated using (true);
create policy "public read" on public.action for select to anon, authenticated using (true);
create policy "public read" on public.vote for select to anon, authenticated using (true);
create policy "public read" on public.person for select to anon, authenticated using (true);
create policy "public read" on public.law_sponsor for select to anon, authenticated using (true);
create policy "public read" on public.outlet for select to anon, authenticated using (true);
create policy "public read" on public.article for select to anon, authenticated using (true);
create policy "public read" on public.law_article for select to anon, authenticated using (reviewed or confidence >= 0.8);
create policy "public read" on public.status_event for select to anon, authenticated using (true);
-- source_record, ingest_run, legistar_client, app_setting: no policies, so only the service role can touch them.

-- Topics
insert into public.topic (slug, name) values
  ('housing', 'Housing'), ('taxes', 'Taxes'), ('transportation', 'Transportation'), ('health', 'Health'),
  ('education', 'Education'), ('labor', 'Labor'), ('environment', 'Environment'), ('safety', 'Safety'),
  ('infrastructure', 'Infrastructure'), ('business', 'Business'), ('veterans', 'Veterans'),
  ('government', 'Government'), ('other', 'Other');
