create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron with schema pg_catalog;

insert into public.app_setting (key, value) values
  ('cron_secret', encode(extensions.gen_random_bytes(24), 'hex')),
  ('functions_url', 'https://wyyuexutrypxqyrgigbl.supabase.co/functions/v1'),
  ('openstates_states', 'ga'),
  ('federal_congresses', '119')
on conflict (key) do nothing;

-- Calls one of the project's edge functions with the shared secret. Used by pg_cron and for manual runs.
create or replace function public.call_fn(fn text, body jsonb default '{}'::jsonb, timeout_ms int default 150000)
returns bigint language plpgsql security definer set search_path = '' as $$
declare rid bigint;
begin
  select net.http_post(
    url := (select value from public.app_setting where key = 'functions_url') || '/' || fn,
    headers := jsonb_build_object('content-type', 'application/json', 'x-enacted-key', (select value from public.app_setting where key = 'cron_secret')),
    body := body,
    timeout_milliseconds := timeout_ms) into rid;
  return rid;
end $$;
revoke execute on function public.call_fn(text, jsonb, int) from public, anon, authenticated;

-- Writes boundaries sent by the seed function.
create or replace function public.set_geoms(items jsonb)
returns int language sql security definer set search_path = '' as $$
  with u as (
    update public.jurisdiction j
    set geom = extensions.st_multi(extensions.st_setsrid(extensions.st_geomfromgeojson(i->>'gj'), 4326))::extensions.geography
    from jsonb_array_elements(items) i
    where (i ? 'slug' and j.slug = i->>'slug')
       or (i ? 'geoid' and j.level = 'county' and j.census_geoid = i->>'geoid')
    returning 1)
  select count(*)::int from u;
$$;
revoke execute on function public.set_geoms(jsonb) from public, anon, authenticated;

-- Public bucket for the bundles every device downloads.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bundles', 'bundles', true, 52428800, array['application/json'])
on conflict (id) do nothing;
