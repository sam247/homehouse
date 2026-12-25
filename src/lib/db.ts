import postgres from "postgres";

type Db = ReturnType<typeof createDb>;

// Kept on globalThis so dev hot reloads reuse the pool instead of leaking connections.
const globalForDb = globalThis as unknown as { homehouseDb?: Db };

function createDb(raw: string) {
  const url = new URL(raw);
  // Prisma-only hint that Supabase adds to some copied strings; Postgres rejects it.
  url.searchParams.delete("pgbouncer");
  const isLocal = ["localhost", "127.0.0.1"].includes(url.hostname);

  return postgres(url.toString(), {
    ssl: isLocal ? false : "require",
    // Supabase's transaction pooler (port 6543) doesn't keep session state, and
    // versions before 2.10 hang on pipelined queries.
    prepare: false,
    max_pipeline: 1,
    fetch_types: false,
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
    query_timeout: 15,
  });
}

export function getDb() {
  const url = process.env.DATABASE_URL?.trim().replace(/^(["'])(.*)\1$/, "$2");
  if (!url) return null;

  if (!globalForDb.homehouseDb) {
    try {
      globalForDb.homehouseDb = createDb(url);
    } catch {
      console.error("db: DATABASE_URL is not a valid connection string");
      return null;
    }
  }
  return globalForDb.homehouseDb;
}
