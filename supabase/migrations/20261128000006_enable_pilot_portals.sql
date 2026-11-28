-- Legistar portals that answered without a token (see the probe in ingest-legistar).
update public.legistar_client set enabled = true, needs_token = false where client in ('atlantaga', 'dekalbcountyga', 'fulton', 'austintexas');
