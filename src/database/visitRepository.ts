import { db } from './database';
import {
  Visit,
  CreateVisitInput,
} from '../types/visit.types';

const generateId = () =>
  `visit-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const getTodayRange = () => {
  const now = new Date();

  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  const end = new Date(now);
  end.setHours(24, 0, 0, 0);

  return {
    start: start.toISOString(),
    end: end.toISOString(),
  };
};

// Insert visit locally
export const createVisit = async (
  input: CreateVisitInput,
): Promise<void> => {
  const id = generateId();
  const createdAt = new Date().toISOString();

  await db.execute(
    `INSERT INTO visits (
      id,
      shop_name,
      outcome,
      note,
      created_at,
      sync_status
    ) VALUES (?, ?, ?, ?, ?, ?)`,
    [
      id,
      input.shop_name.trim(),
      input.outcome,
      input.note.trim(),
      createdAt,
      'pending',
    ],
  );
};

// Get today's visits
export const getTodayVisits = async (): Promise<Visit[]> => {
  const { start, end } = getTodayRange();

  const result = await db.execute(
    `SELECT * FROM visits
     WHERE created_at >= ? AND created_at < ?
     ORDER BY created_at DESC`,
    [start, end],
  );

  return result.rows.map(row => ({
    id: row.id as string,
    shop_name: row.shop_name as string,
    outcome: row.outcome as string,
    note: row.note as string,
    created_at: row.created_at as string,
    sync_status: row.sync_status as 'pending' | 'synced' | 'failed',
    synced_at: row.synced_at as string | null,
    retry_count: row.retry_count as number,
    last_error: row.last_error as string | null,
  })) as Visit[];
};

// Get all records waiting for sync
export const getPendingVisits = async (): Promise<Visit[]> => {
  const result = await db.execute(
    `SELECT * FROM visits
     WHERE sync_status IN ('pending', 'failed')
     ORDER BY created_at ASC`,
  );

  return result.rows.map(row => ({
    id: row.id as string,
    shop_name: row.shop_name as string,
    outcome: row.outcome as string,
    note: row.note as string,
    created_at: row.created_at as string,
    sync_status: row.sync_status as 'pending' | 'synced' | 'failed',
    synced_at: row.synced_at as string | null,
    retry_count: row.retry_count as number,
    last_error: row.last_error as string | null,
  })) as Visit[];
};

// Update sync status
export const updateVisitSyncStatus = async (
  id: string,
  status: Visit['sync_status'],
  error: string | null = null,
): Promise<void> => {
  if (status === 'synced') {
    await db.execute(
      `UPDATE visits
       SET sync_status = ?,
           synced_at = ?,
           last_error = NULL
       WHERE id = ?`,
      ['synced', new Date().toISOString(), id],
    );

    return;
  }

  if (status === 'failed') {
    await db.execute(
      `UPDATE visits
       SET sync_status = ?,
           retry_count = retry_count + 1,
           last_error = ?
       WHERE id = ?`,
      ['failed', error, id],
    );

    return;
  }

  await db.execute(
    `UPDATE visits
     SET sync_status = ?,
         last_error = ?
     WHERE id = ?`,
    [status, error, id],
  );
};