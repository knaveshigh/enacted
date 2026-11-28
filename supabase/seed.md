# Seeding a fresh project

1. Apply the migrations in order.
2. Deploy the functions in `supabase/functions` with `verify_jwt = false` (each checks the shared secret itself).
3. In SQL: `select public.call_fn('seed', '{"step":"places"}');` then `select public.call_fn('seed', '{"step":"geoms"}');`
4. Add parents: run the three `insert into public.jurisdiction_parent ...` statements in `supabase/seed_parents.sql`.
5. `select public.call_fn('ingest-legistar', '{"mode":"probe"}');` and enable the portals that answer.
6. `select public.call_fn('ingest-federal', '{"mode":"list"}');` and `select public.call_fn('publish-bundles');`
