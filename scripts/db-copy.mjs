// One-off copy of CMS content and bookings from the old Neon database.
//
//   OLD_DATABASE_URL=<neon> DATABASE_URL=<supabase> npm run db:copy
//
// Only reads from the old database. Safe to re-run: rows whose id already
// exists in the new database are left alone. Admin sessions and sign-in codes
// are deliberately not copied, so the admin signs in again after the switch.
import { connect } from "./db-connect.mjs";

const TABLES = ["posts", "availability_blocks", "booking_requests"];

if (process.env.OLD_DATABASE_URL?.trim() === process.env.DATABASE_URL?.trim()) {
  console.error("OLD_DATABASE_URL and DATABASE_URL must be different databases");
  process.exit(1);
}

const from = connect("OLD_DATABASE_URL");
const to = connect("DATABASE_URL");

try {
  await to.begin(async (tx) => {
    for (const table of TABLES) {
      // Round-trip as JSON text inside Postgres so dates and timestamps keep full precision.
      const [{ total, data }] = await from`
        SELECT count(*)::int AS total, coalesce(json_agg(t), '[]')::text AS data
        FROM ${from(table)} t
      `;
      const inserted = await tx`
        INSERT INTO ${tx(table)}
        SELECT * FROM json_populate_recordset(null::${tx(table)}, ${data}::text::json)
        ON CONFLICT (id) DO NOTHING
        RETURNING id
      `;
      const [{ missing }] = await tx`
        SELECT count(*)::int AS missing
        FROM json_populate_recordset(null::${tx(table)}, ${data}::text::json) s
        WHERE NOT EXISTS (SELECT 1 FROM ${tx(table)} d WHERE d.id = s.id)
      `;
      if (missing > 0) throw new Error(`${table}: ${missing} rows did not copy`);
      console.log(`${table}: ${total} in old database, ${inserted.length} copied, ${total - inserted.length} already present`);
    }
  });
  console.log("Copy complete.");
} finally {
  await Promise.all([from.end(), to.end()]);
}
