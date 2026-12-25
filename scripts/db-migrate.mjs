import fs from "node:fs/promises";
import path from "node:path";
import { connect } from "./db-connect.mjs";

const sql = connect("DATABASE_URL");

try {
  await sql`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  const migrationsDir = path.resolve("db", "migrations");
  const migrationFiles = (await fs.readdir(migrationsDir))
    .filter((f) => f.endsWith(".sql"))
    .sort((a, b) => a.localeCompare(b));

  const applied = await sql`SELECT id FROM schema_migrations`;
  const appliedSet = new Set(applied.map((r) => r.id));

  for (const file of migrationFiles) {
    if (appliedSet.has(file)) continue;

    const script = await fs.readFile(path.join(migrationsDir, file), "utf8");

    process.stdout.write(`Applying ${file}...\n`);
    await sql.begin(async (tx) => {
      await tx.unsafe(script);
      await tx`INSERT INTO schema_migrations (id) VALUES (${file})`;
    });
  }

  process.stdout.write("Migrations complete.\n");
} finally {
  await sql.end();
}
