import postgres from "postgres";

/** Opens a single connection from the named environment variable, or exits. */
export function connect(envName) {
  const raw = process.env[envName]?.trim();
  if (!raw) {
    console.error(`Missing ${envName}`);
    process.exit(1);
  }

  const url = new URL(raw);
  url.searchParams.delete("pgbouncer");
  const isLocal = ["localhost", "127.0.0.1"].includes(url.hostname);

  return postgres(url.toString(), {
    ssl: isLocal ? false : "require",
    prepare: false,
    max_pipeline: 1,
    max: 1,
    connect_timeout: 10,
    onnotice: () => {},
  });
}
