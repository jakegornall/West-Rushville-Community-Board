import { neon } from "@neondatabase/serverless";

export function getDb() {
  const sql = neon(process.env.DATABASE_URL!);
  return sql;
}

export async function initializeDatabase() {
  const sql = getDb();

  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      display_name VARCHAR(100),
      address_hash VARCHAR(128) UNIQUE NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS issues (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      description TEXT NOT NULL,
      category VARCHAR(50) NOT NULL DEFAULT 'general',
      author_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      author_display_name VARCHAR(100),
      status VARCHAR(20) DEFAULT 'open',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS votes (
      id SERIAL PRIMARY KEY,
      issue_id INTEGER REFERENCES issues(id) ON DELETE CASCADE NOT NULL,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE NOT NULL,
      vote_type SMALLINT NOT NULL CHECK (vote_type IN (-1, 1)),
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      UNIQUE(issue_id, user_id)
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS ordinances (
      id SERIAL PRIMARY KEY,
      ordinance_number VARCHAR(50),
      title VARCHAR(300) NOT NULL,
      content TEXT NOT NULL,
      category VARCHAR(100),
      effective_date DATE,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    )
  `;

  // Create indexes if they don't exist
  await sql`CREATE INDEX IF NOT EXISTS idx_issues_status ON issues(status)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_issues_created_at ON issues(created_at DESC)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_votes_issue_id ON votes(issue_id)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_votes_user_id ON votes(user_id)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_ordinances_category ON ordinances(category)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_ordinances_title ON ordinances USING gin(to_tsvector('english', title))`;
  await sql`CREATE INDEX IF NOT EXISTS idx_ordinances_content ON ordinances USING gin(to_tsvector('english', content))`;
}
