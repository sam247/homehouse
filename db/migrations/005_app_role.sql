-- Least-privilege login for the website. Created without a password; enable it with:
--   ALTER ROLE homehouse_app LOGIN PASSWORD '...';
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'homehouse_app') THEN
    CREATE ROLE homehouse_app NOLOGIN;
  END IF;
END
$$;

GRANT USAGE ON SCHEMA public TO homehouse_app;
GRANT SELECT, INSERT, UPDATE, DELETE
  ON posts, availability_blocks, magic_link_tokens, admin_sessions, booking_requests
  TO homehouse_app;

CREATE POLICY homehouse_app_all ON posts TO homehouse_app USING (true) WITH CHECK (true);
CREATE POLICY homehouse_app_all ON availability_blocks TO homehouse_app USING (true) WITH CHECK (true);
CREATE POLICY homehouse_app_all ON magic_link_tokens TO homehouse_app USING (true) WITH CHECK (true);
CREATE POLICY homehouse_app_all ON admin_sessions TO homehouse_app USING (true) WITH CHECK (true);
CREATE POLICY homehouse_app_all ON booking_requests TO homehouse_app USING (true) WITH CHECK (true);
