// Stage 9.1 smoke test: proves the Neon connection string works, pgvector is
// enabled, and the knowledge table exists. Run from server/:
//   node src/db-check.js
import 'dotenv/config'
import pg from 'pg'

const { Pool } = pg

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error(
      'db-check: NO DATABASE_URL in server/.env — paste it from the Neon dashboard first.'
    )
    process.exit(1)
  }

  const pool = new Pool({ connectionString: process.env.DATABASE_URL })

  try {
    const { rows } = await pool.query(
      `SELECT
         (SELECT extversion FROM pg_extension WHERE extname = 'vector') AS vector_version,
         (SELECT count(*) FROM guide_chunks) AS chunks`
    )
    console.log(
      `db-check: OK — Neon reachable | pgvector ${rows[0].vector_version} | guide_chunks rows: ${rows[0].chunks}`
    )
  } catch (err) {
    console.error('db-check FAILED:', err.message)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

main()