-- Supabase publishes every table in the public schema through its Data API.
-- The site only talks to Postgres directly from the server (as the table owner,
-- which bypasses RLS), so close the API off: these tables hold guest contact
-- details and admin sessions. No policies are defined on purpose.
ALTER TABLE schema_migrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE availability_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE magic_link_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  api_role text;
BEGIN
  -- These roles only exist on Supabase.
  FOR api_role IN SELECT rolname FROM pg_roles WHERE rolname IN ('anon', 'authenticated') LOOP
    EXECUTE format(
      'REVOKE ALL ON schema_migrations, posts, availability_blocks, magic_link_tokens, admin_sessions, booking_requests FROM %I',
      api_role
    );
  END LOOP;
END
$$;
