-- Schedules (UTC). Each job calls an edge function with the shared secret.
select cron.schedule('enacted-federal-list', '7 * * * *', $$select public.call_fn('ingest-federal', '{"mode":"list"}'::jsonb)$$);
select cron.schedule('enacted-federal-enrich', '*/30 * * * *', $$select public.call_fn('ingest-federal', '{"mode":"enrich"}'::jsonb)$$);
select cron.schedule('enacted-states-sync', '23 7 * * *', $$select public.call_fn('ingest-states', '{}'::jsonb)$$);
select cron.schedule('enacted-legistar-sync', '43 * * * *', $$select public.call_fn('ingest-legistar', '{"mode":"sync"}'::jsonb)$$);
select cron.schedule('enacted-publish', '*/15 * * * *', $$select public.call_fn('publish-bundles', '{}'::jsonb)$$);
