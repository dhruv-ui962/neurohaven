-- Lets the app's signed-in users (and visitors, for spaces) use the tables.
-- Newer Supabase projects don't grant these automatically. Safe to run more than once.
grant usage on schema public to anon, authenticated;
grant select on public.spaces to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on all functions in schema public to authenticated;
