import { db } from './database';

export const initializeDatabase = async (): Promise<void> => {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS visits (
      id TEXT PRIMARY KEY NOT NULL,
      shop_name TEXT NOT NULL,
      outcome TEXT NOT NULL,
      note TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      sync_status TEXT NOT NULL DEFAULT 'pending',
      synced_at TEXT,
      retry_count INTEGER NOT NULL DEFAULT 0,
      last_error TEXT
    )
  `);

  await db.execute(`
    CREATE INDEX IF NOT EXISTS idx_visits_created_at
    ON visits(created_at)
  `);

  await db.execute(`
    CREATE INDEX IF NOT EXISTS idx_visits_sync_status
    ON visits(sync_status)
  `);
};