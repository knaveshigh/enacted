-- Card-shaped rows the app reads directly (same fields as the mockup's law objects).
create or replace view public.law_card
with (security_invoker = true) as
select
  l.id,
  l.source || ':' || l.source_key as key,
  j.slug as pk,
  initcap(j.level::text) as level,
  case when j.level = 'nation' then 'United States'
       when j.level = 'state' then j.name
       else j.name || ', ' || upper(j.state_code) end as place,
  coalesce(l.identifier, '') as identifier,
  l.bill_identifier,
  l.title,
  coalesce(l.summary, '') as summary,
  l.summary_source,
  coalesce(l.signed_on, l.passed_on) as passed,
  l.effective_on as eff,
  l.effective_checked,
  coalesce(t.name, 'Other') as topic,
  coalesce(t.slug, 'other') as topic_slug,
  (select count(*) from public.law_article la where la.law_id = l.id and (la.reviewed or la.confidence >= 0.8))::int as cov,
  l.status,
  l.official_url,
  l.text_url,
  l.updated_at
from public.law l
join public.jurisdiction j on j.id = l.jurisdiction_id
left join lateral (
  select tp.name, tp.slug from public.law_topic lt join public.topic tp on tp.id = lt.topic_id
  where lt.law_id = l.id order by lt.is_primary desc, tp.id limit 1
) t on true;

-- Every ancestor of each jurisdiction (city -> county -> state -> nation), for feed matching on the device.
create or replace view public.jurisdiction_ancestors
with (security_invoker = true) as
with recursive up as (
  select child_id as id, parent_id as ancestor_id, 1 as depth from public.jurisdiction_parent
  union
  select up.id, jp.parent_id, up.depth + 1 from up join public.jurisdiction_parent jp on jp.child_id = up.ancestor_id where up.depth < 5
)
select j.slug, array_agg(distinct a.slug) as ancestors
from up join public.jurisdiction j on j.id = up.id join public.jurisdiction a on a.id = up.ancestor_id
group by j.slug;

-- Public full-text search, with optional state and level filters.
create or replace function public.search_laws(q text, state text default null, lim int default 50)
returns setof public.law_card
language sql stable security invoker set search_path = '' as $$
  select c.* from public.law_card c
  join public.law l on l.id = c.id
  join public.jurisdiction j on j.id = l.jurisdiction_id
  where l.fts @@ websearch_to_tsquery('english', q)
    and (state is null or j.state_code = state or j.level = 'nation')
  order by ts_rank(l.fts, websearch_to_tsquery('english', q)) desc, c.passed desc nulls last
  limit least(lim, 200);
$$;

-- Bundle builders: the public files devices download. Same for everyone, so they reveal nothing about a reader.
create or replace function public.bundle_federal()
returns jsonb language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'kind', 'federal', 'generated_at', now(),
    'laws', coalesce(jsonb_agg(to_jsonb(c) - 'id' - 'updated_at' order by c.passed desc nulls last), '[]'::jsonb))
  from public.law_card c where c.pk = 'us';
$$;

create or replace function public.bundle_state(code text)
returns jsonb language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'kind', 'state', 'state', code, 'generated_at', now(),
    'laws', coalesce((
      select jsonb_agg(to_jsonb(c) - 'id' - 'updated_at' order by c.passed desc nulls last)
      from public.law_card c join public.jurisdiction j on j.slug = c.pk
      where j.state_code = code and j.level <> 'nation'), '[]'::jsonb),
    'places', coalesce((
      select jsonb_agg(jsonb_build_object('slug', j.slug, 'name', j.short_name, 'level', initcap(j.level::text), 'ancestors', coalesce(a.ancestors, '{}')) order by j.level, j.name)
      from public.jurisdiction j left join public.jurisdiction_ancestors a on a.slug = j.slug
      where j.state_code = code), '[]'::jsonb));
$$;

create or replace function public.bundle_index()
returns jsonb language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'generated_at', now(),
    'federal', jsonb_build_object('path', 'federal.json', 'laws', (select count(*) from public.law_card where pk = 'us')),
    'states', coalesce((
      select jsonb_agg(jsonb_build_object('state', j.state_code, 'name', j.name, 'path', 'state-' || j.state_code || '.json',
        'laws', (select count(*) from public.law l2 join public.jurisdiction j2 on j2.id = l2.jurisdiction_id where j2.state_code = j.state_code)) order by j.name)
      from public.jurisdiction j where j.level = 'state'), '[]'::jsonb));
$$;

-- Map counts: laws passed per state (or per county inside a state) in a year, optionally by topic.
create or replace function public.map_counts(yr int, state text default null, topic_slug text default null)
returns table (slug text, name text, census_geoid text, n bigint)
language sql stable security invoker set search_path = '' as $$
  select j.slug, j.name, j.census_geoid, count(c.id)
  from public.jurisdiction j
  left join public.law_card c on c.pk = j.slug
    and extract(year from c.passed) = yr
    and (topic_slug is null or c.topic_slug = topic_slug)
  where (state is null and j.level = 'state') or (state is not null and j.level = 'county' and j.state_code = state)
  group by j.slug, j.name, j.census_geoid;
$$;
